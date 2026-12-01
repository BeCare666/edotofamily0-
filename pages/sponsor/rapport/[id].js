import { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { Loader2, Printer } from "lucide-react";
import BrandMark from "../../../components/BrandMark";
import { API, api, dateOnly, fcfa, token } from "../../../components/pickup-dashboard/api";
import { CumulativeLines, HBars } from "../../../components/dashboard-ui/charts";
import AccessDenied from "../../../components/dashboard-ui/AccessDenied";

// Rapport d'impact d'une campagne (01/12/2026), pour le sponsor qui la soutient.
// Mêmes données que l'analyse de l'espace sponsor (GET sponsor/campaigns/:id) : chiffres agrégés seulement,
// aucun nom ni e-mail, donc sans validation de l'admin (contrairement à l'Excel nominatif).
// Impression ou « Enregistrer au format PDF » depuis le navigateur. Campagne non terminée : rapport provisoire.

const pct = (v) => (v === null || v === undefined ? "non calculé" : `${String(v).replace(".", ",")} %`);
const nf = (n) => Number(n || 0).toLocaleString("fr-FR");
const day = (d) => (d ? dateOnly(`${d}T12:00:00Z`) : "non définie");

function Stat({ label, value, hint }) {
    return (
        <div className="rounded-xl border border-[#E7E2DC] p-4 break-inside-avoid">
            <p className="text-[12px] text-[#77716B]">{label}</p>
            <p className="mt-1 text-[28px] font-semibold leading-none tabular-nums text-[#161412]">{value}</p>
            {hint && <p className="mt-1.5 text-[12px] text-[#77716B]">{hint}</p>}
        </div>
    );
}

function Block({ title, sub, children }) {
    return (
        <section className="mt-8 break-inside-avoid">
            <h2 className="text-[18px] font-semibold text-[#161412]">{title}</h2>
            {sub && <p className="text-[12px] text-[#77716B]">{sub}</p>}
            <div className="mt-4">{children}</div>
        </section>
    );
}

export default function ImpactReport() {
    const router = useRouter();
    const { id } = router.query;
    const [data, setData] = useState(null);
    const [sponsor, setSponsor] = useState(null);
    const [publicSponsors, setPublicSponsors] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!router.isReady) return;
        if (!token()) {
            try { localStorage.setItem("redirect_after_login", `/sponsor/rapport/${id}`); } catch { }
            router.replace("/login");
            return;
        }
        Promise.all([api(`sponsor/campaigns/${id}`), api("sponsor/me")])
            .then(([d, s]) => { setData(d); setSponsor(s); })
            .catch((e) => {
                if (e.status === 401) {
                    try { localStorage.removeItem("token"); localStorage.setItem("redirect_after_login", `/sponsor/rapport/${id}`); } catch { }
                    router.replace("/login");
                } else setError(e.status === 403 ? "Ce rapport est réservé aux sponsors d’E.doto family." : e.message);
            });
        // Sponsors affichés publiquement sur la campagne (nom et logo, classés par montant)
        fetch(`${API}/campaigns/${id}`).then((r) => (r.ok ? r.json() : null)).then((c) => setPublicSponsors(c?.sponsors || [])).catch(() => { });
    }, [router, router.isReady, id]);

    if (error) return <AccessDenied message={error} here={`/sponsor/rapport/${id}`} />;
    if (!data || !sponsor) {
        return <div className="flex min-h-screen items-center justify-center text-[#77716B]"><Loader2 className="animate-spin" /></div>;
    }

    const c = data.campaign;
    const i = data.indicators;
    const provisional = c.status !== "terminee";
    const today = new Date().toLocaleDateString("fr-FR", { timeZone: "Africa/Porto-Novo", day: "2-digit", month: "long", year: "numeric" });
    const othersVisible = publicSponsors.filter((s) => s.name !== sponsor.name);

    return (
        <>
            <Head>
                <title>{`Rapport d’impact · ${c.title} · E.doto family`}</title>
                <meta name="robots" content="noindex" />
            </Head>
            <style jsx global>{`
                @media print {
                    @page { size: A4; margin: 14mm; }
                    .no-print { display: none !important; }
                    body { background: #fff !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                }
            `}</style>

            <div className="min-h-screen bg-[#F4F1ED] py-8 print:bg-white print:py-0">
                <div className="no-print mx-auto mb-4 flex max-w-[860px] items-center justify-between px-4">
                    <Link href="/sponsor" className="text-sm text-[#6B655D] hover:text-[#1A1814]">Retour à mon espace</Link>
                    <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-2xl bg-[#1A1814] px-5 py-3 text-sm font-medium text-white">
                        <Printer size={16} /> Imprimer ou enregistrer en PDF
                    </button>
                </div>

                <article className="mx-auto max-w-[860px] bg-white px-8 py-10 shadow-sm print:max-w-none print:px-0 print:py-0 print:shadow-none sm:px-12">
                    <header className="flex flex-wrap items-start justify-between gap-6 border-b border-[#E7E2DC] pb-6">
                        <BrandMark />
                        <div className="text-right text-[12px] text-[#77716B]">
                            <p>Rapport d’impact</p>
                            <p>Établi le {today}</p>
                        </div>
                    </header>

                    {provisional && (
                        <p className="mt-6 rounded-xl bg-[#FFF4E5] px-4 py-3 text-[13px] text-[#8A5300]">
                            Rapport provisoire : la campagne est {c.status === "a_venir" ? "à venir" : "en cours"}. Les chiffres changeront jusqu’à sa clôture.
                        </p>
                    )}

                    <section className="mt-8">
                        <p className="text-[13px] text-[#77716B]">Campagne</p>
                        <h1 className="mt-1 text-[32px] font-semibold leading-tight text-[#161412]">{c.title}</h1>
                        <p className="mt-2 text-[14px] text-[#3A3632]">
                            {c.cities.join(", ") || "Ville non renseignée"} · du {day(c.date_start)} au {day(c.date_end)} · {c.status_label}
                        </p>
                        <dl className="mt-5 grid grid-cols-1 gap-4 text-[14px] sm:grid-cols-2">
                            <div>
                                <dt className="text-[12px] text-[#77716B]">Rapport établi pour</dt>
                                <dd className="mt-1 flex items-center gap-3 font-medium text-[#161412]">
                                    {sponsor.logo_url && (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img src={sponsor.logo_url} alt="" className="h-8 w-auto max-w-[110px] object-contain" />
                                    )}
                                    {sponsor.name}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-[12px] text-[#77716B]">Votre contribution</dt>
                                <dd className="mt-1 font-medium text-[#161412]">{fcfa(c.contribution)}</dd>
                            </div>
                            {othersVisible.length > 0 && (
                                <div className="sm:col-span-2">
                                    <dt className="text-[12px] text-[#77716B]">Avec le soutien de</dt>
                                    <dd className="mt-1 text-[#161412]">{othersVisible.map((s) => s.name).join(", ")}</dd>
                                </div>
                            )}
                        </dl>
                    </section>

                    <Block title="Résultats" sub="Chaque kit est remis contre un code, dans un point de retrait identifié.">
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                            <Stat label="Kits fournis" value={nf(i.objective_kits)} />
                            <Stat label="Inscrits" value={nf(i.registrations)} hint={`${nf(i.not_withdrawn)} sans retrait`} />
                            <Stat label="Codes validés" value={nf(i.validated)} />
                            <Stat label="Kits retirés" value={nf(i.withdrawn)} hint={`${pct(i.withdrawal_rate)} des kits fournis`} />
                        </div>
                        {i.average_delay_days !== null && (
                            <p className="mt-3 text-[13px] text-[#3A3632]">Délai moyen entre l’inscription et le retrait : {String(i.average_delay_days).replace(".", ",")} jour(s).</p>
                        )}
                    </Block>

                    {(c.funded?.product || c.funded?.teleconsultation) && (
                        <Block title="Produit et consultations offerts">
                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                                {c.funded.product && <Stat label={`${c.funded.product.name} offert`} value={`${nf(c.funded.product.attributed)} / ${nf(c.funded.product.quantity)}`} hint="Unités attribuées sur financées" />}
                                {c.funded.product && <Stat label="Produits retirés" value={nf(c.funded.product.withdrawn)} />}
                                {c.funded.teleconsultation && <Stat label="Téléconsultations" value={`${nf(c.funded.teleconsultation.booked)} / ${nf(c.funded.teleconsultation.quantity)}`} hint="Réservées sur financées" />}
                                {c.funded.teleconsultation && <Stat label="Consultations réalisées" value={nf(c.funded.teleconsultation.completed)} hint="Aucune information médicale partagée" />}
                            </div>
                        </Block>
                    )}

                    <Block title="Évolution" sub="Inscriptions et retraits cumulés, avec l’objectif">
                        <CumulativeLines series={data.daily} objective={i.objective_kits} />
                    </Block>

                    <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
                        <Block title="Par sexe" sub="Retirés / inscrits">{i.registrations ? <HBars rows={data.by_sex || []} /> : <p className="text-[13px] text-[#77716B]">Aucun inscrit</p>}</Block>
                        <Block title="Par tranche d’âge" sub="Retirés / inscrits, âge au jour de l’inscription">{i.registrations ? <HBars rows={data.by_age || []} /> : <p className="text-[13px] text-[#77716B]">Aucun inscrit</p>}</Block>
                        <Block title="Par ville" sub="Retirés / inscrits">{data.by_city.length ? <HBars rows={data.by_city} /> : <p className="text-[13px] text-[#77716B]">Aucun inscrit</p>}</Block>
                        <Block title="Par point de retrait" sub="Retirés / inscrits">{data.by_pickup_point.length ? <HBars rows={data.by_pickup_point} /> : <p className="text-[13px] text-[#77716B]">Aucun inscrit</p>}</Block>
                    </div>

                    <footer className="mt-10 border-t border-[#E7E2DC] pt-5 text-[11px] leading-relaxed text-[#77716B]">
                        <p>Données agrégées issues de la plateforme E.doto family : aucun nom, aucune adresse e-mail ni aucune information médicale des bénéficiaires ne figure dans ce rapport.</p>
                        <p className="mt-1">Traitement autorisé par l’APDP (autorisation n° 2026-327/AT/APDP/DST/SC). BeCare SARL.</p>
                    </footer>
                </article>
            </div>
        </>
    );
}

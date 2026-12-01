import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, BadgeCheck, Building2, ChevronDown, Gift, HandCoins, KeyRound, Landmark, LockKeyhole, MapPinned, Package, Radar, ShieldCheck, Stethoscope, Target, UserCheck } from "lucide-react";
import Reveal from "../components/home/Reveal";
import { PARTNERS } from "../components/home/Partners";
import heroPhoto from "../public/images/campagnes_uac.png";

// Page publique « Sponsors » (01/12/2026, rapports/PLAN_OFFRE_SPONSORS.md).
// Cibles : bailleurs ET entreprises. Tarif « sur demande ». Captures de l'espace sponsor en données de
// démonstration, signalées comme telles. Aucun témoignage (aucun retour de sponsor à ce jour).
// Chaque phrase décrit ce que la plateforme fait réellement (code, ciblage, espace sponsor, export validé).

const INK = "#14110F";
const ROSE = "#B8336A";

const FUND = [
    { icon: Gift, title: "Des kits gratuits", text: "Distribués aux jeunes de votre public, dans les villes de votre choix." },
    { icon: Package, title: "Un produit de la boutique", text: "Offert à 0 FCFA aux personnes ciblées, retiré dans un point de retrait." },
    { icon: Stethoscope, title: "Des téléconsultations", text: "Avec un médecin, offertes au public ciblé, réservables en ligne." },
];

const STEPS = [
    { title: "Vous proposez votre campagne", text: "Villes, dates, nombre de kits, public ciblé : depuis votre espace sponsor." },
    { title: "E.doto family la valide", text: "L’équipe étudie la demande, puis crée la campagne avec vous." },
    { title: "Les jeunes ciblés font leur demande", text: "Âge, sexe et ville sont vérifiés. Une seule demande par personne." },
    { title: "Un code de retrait est envoyé", text: "Il est personnel et lié à un point de retrait proche." },
    { title: "Le kit est remis contre le code", text: "Au point de retrait, qui valide le code : la remise est enregistrée." },
    { title: "Vous suivez tout en direct", text: "Carte, villes, points, taux de retrait, rapport d’impact." },
];

const SEE = [
    { icon: Radar, title: "Carte en direct", text: "Points de retrait actifs, retraits du jour, actualisée toutes les 30 secondes." },
    { icon: MapPinned, title: "Villes et points de retrait", text: "Inscrits, codes validés, kits retirés et taux, partout où la campagne se déroule." },
    { icon: UserCheck, title: "Public touché", text: "Répartition par sexe et par tranche d’âge, sans aucun nom." },
    { icon: Target, title: "Prévision", text: "Kits retirés estimés à la date de fin, au rythme actuel." },
    { icon: BadgeCheck, title: "Rapport d’impact", text: "Prêt à imprimer ou à enregistrer en PDF pour votre direction ou vos bailleurs." },
    { icon: KeyRound, title: "Export de la campagne", text: "Fichier Excel détaillé, après validation, une fois la campagne terminée." },
];

const SHOTS = [
    { src: "/images/sponsors/espace-carte.png", title: "Carte en direct" },
    { src: "/images/sponsors/espace-analyse.png", title: "Analyse d’une campagne" },
    { src: "/images/sponsors/rapport-impact.png", title: "Rapport d’impact" },
];

const AUDIENCES = [
    {
        icon: Landmark,
        title: "Bailleurs et institutions",
        who: "Agences, ambassades, fondations, ministères, ONG internationales",
        points: [
            "Preuve de remise : chaque kit est retiré contre un code, dans un point identifié, à une date enregistrée.",
            "Ciblage vérifié deux fois : à la demande puis au retrait.",
            "Répartition par sexe et par âge pour vos indicateurs.",
            "Rapport d’impact et export Excel pour vos comptes rendus.",
        ],
    },
    {
        icon: Building2,
        title: "Entreprises",
        who: "Engagement sociétal, marques, banques, opérateurs, laboratoires",
        points: [
            "Votre nom et votre logo sur la campagne, sur la page Campagnes du site.",
            "Une action utile et mesurable auprès des jeunes de vos villes.",
            "Un rapport d’impact clair à partager en interne et avec vos partenaires.",
            "Le montant de votre contribution n’est jamais affiché.",
        ],
    },
];

const GUARANTEES = [
    { icon: ShieldCheck, title: "Autorisation APDP", text: "Traitement autorisé par l’Autorité de protection des données personnelles (n° 2026-327/AT/APDP/DST/SC)." },
    { icon: LockKeyhole, title: "Bénéficiaires protégés", text: "Aucun nom dans votre tableau de bord. La liste nominative n’est remise qu’après validation, campagne terminée." },
    { icon: UserCheck, title: "Une fois par personne", text: "Un compte, un appareil, une demande par campagne : les doublons sont bloqués." },
    { icon: KeyRound, title: "Contrôle au retrait", text: "Code personnel validé par le point de retrait, âge et sexe contrôlés à nouveau." },
];

const FAQ = [
    { q: "Qui peut devenir sponsor ?", a: "Toute organisation : entreprise, ONG, fondation, institution, ambassade. L’inscription est libre et votre espace est disponible tout de suite ; chaque demande de campagne est ensuite étudiée par l’équipe E.doto family." },
    { q: "Combien coûte une campagne ?", a: "Le montant dépend du nombre de kits, des produits ou des consultations financés et des villes. Le tarif est communiqué sur demande : contactez-nous ou déposez une demande de campagne depuis votre espace." },
    { q: "Comment savoir que les kits arrivent vraiment aux jeunes ?", a: "Chaque kit est remis contre un code personnel, validé par un point de retrait identifié. Chaque remise est enregistrée et apparaît dans votre espace : carte en direct, villes, points de retrait, taux de retrait." },
    { q: "Qui reçoit les kits ?", a: "Le public que vous ciblez : sexe, tranche d’âge et villes de la campagne. Ces critères sont vérifiés à la demande puis au retrait, et chaque personne ne peut demander qu’une fois." },
    { q: "Verrai-je les noms des bénéficiaires ?", a: "Non dans votre tableau de bord : vous voyez des chiffres et des graphiques. Une liste nominative peut être exportée une fois la campagne terminée, seulement après validation par E.doto family." },
    { q: "Mon nom apparaîtra-t-il sur la campagne ?", a: "Oui si vous le souhaitez : votre nom et votre logo s’affichent sur la carte et la page de la campagne. Vous pouvez les masquer à tout moment depuis votre espace. Le montant n’est jamais affiché." },
    { q: "Peut-on financer autre chose que des kits ?", a: "Oui : un produit de la boutique, offert à 0 FCFA aux personnes ciblées, et des téléconsultations avec un médecin. Vous suivez le nombre attribué ; aucune information médicale n’est partagée." },
];

function Faq() {
    const [open, setOpen] = useState<number | null>(0);
    return (
        <ul className="divide-y divide-[#ECE2D8] border-y border-[#ECE2D8]">
            {FAQ.map((f, i) => (
                <li key={f.q}>
                    <button type="button" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}
                        className="flex w-full items-center justify-between gap-6 py-6 text-left">
                        <span className="text-[18px] font-normal tracking-[-0.01em] text-[#14110F] sm:text-[20px]">{f.q}</span>
                        <ChevronDown size={20} className={`shrink-0 text-[#7A7067] transition-transform duration-300 ${open === i ? "rotate-180" : ""}`} />
                    </button>
                    {open === i && <p className="max-w-3xl pb-6 text-[15.5px] leading-[1.75] text-[#6B645D]">{f.a}</p>}
                </li>
            ))}
        </ul>
    );
}

export default function SponsorsPage() {
    return (
        <>
            <Head>
                <title>Devenir sponsor · E.doto family</title>
                <meta key="description" name="description" content="Financez des kits, des produits ou des téléconsultations pour les jeunes. Chaque remise est vérifiée par un code, suivie en direct, et vous recevez votre rapport d’impact." />
            </Head>

            <main className="bg-white text-[#14110F]">
                {/* 1. Accroche */}
                <section className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 pb-20 pt-10 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-28 lg:pt-16">
                    <Reveal>
                        <p className="text-[14px] text-[#7A7067]">Sponsors</p>
                        <h1 className="mt-4 text-[44px] font-light leading-[1.02] tracking-[-0.045em] sm:text-[64px]">
                            Vous financez.<br />
                            Nous remettons à <span style={{ color: ROSE }}>la bonne personne</span>.<br />
                            Vous le voyez en direct.
                        </h1>
                        <p className="mt-7 max-w-xl text-[17px] leading-[1.75] text-[#6B645D]">
                            E.doto family distribue vos kits, produits et téléconsultations aux jeunes que vous ciblez, contre un code, dans des points de retrait identifiés. Chaque remise est enregistrée et visible dans votre espace.
                        </p>
                        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                            <Link href="/sponsor/inscription" className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[15px] text-white transition hover:opacity-90" style={{ background: INK }}>
                                Devenir sponsor <ArrowRight size={17} />
                            </Link>
                            <Link href="/contact" className="inline-flex items-center justify-center rounded-full border border-[#14110F] px-7 py-3.5 text-[15px] transition hover:bg-[#14110F] hover:text-white">
                                Nous contacter
                            </Link>
                        </div>
                        <p className="mt-4 text-[13px] text-[#7A7067]">
                            Déjà sponsor ? <Link href="/login" className="underline underline-offset-4 hover:text-[#14110F]">Accéder à mon espace</Link>
                        </p>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#F4F1ED] sm:aspect-[5/4] lg:aspect-[4/5]">
                            <Image src={heroPhoto} alt="Jeunes lors d’une campagne E.doto family" fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                        </div>
                    </Reveal>
                </section>

                {/* 2. Le problème (texte du pitch) */}
                <section className="bg-[#F8F4EF]">
                    <div className="mx-auto max-w-5xl px-5 py-24 sm:px-8 lg:py-32">
                        <Reveal>
                            <p className="text-[24px] font-light leading-[1.5] tracking-[-0.02em] text-[#14110F] sm:text-[32px]">
                                Les solutions en santé sexuelle et reproductive existent, mais beaucoup de jeunes hésitent encore à y accéder. Et même lorsque des campagnes sont financées, il reste important de pouvoir <span style={{ color: ROSE }}>suivre concrètement les actions réalisées et leurs résultats</span>.
                            </p>
                            <p className="mt-8 text-[16px] text-[#6B645D]">C’est ce décalage entre les solutions disponibles et l’accès réel que E.doto family veut réduire.</p>
                        </Reveal>
                    </div>
                </section>

                {/* 3. Ce que vous pouvez financer */}
                <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
                    <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                        <h2 className="text-[40px] font-light leading-[1.05] tracking-[-0.045em] sm:text-[56px]">Ce que vous <span style={{ color: ROSE }}>financez</span></h2>
                        <p className="max-w-sm text-[16px] leading-[1.7] text-[#6B645D]">Seul ou combiné, pour le public et les villes de votre choix.</p>
                    </Reveal>
                    <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
                        {FUND.map((f, i) => (
                            <Reveal key={f.title} delay={i * 0.07} className="flex flex-col justify-between gap-12 rounded-[26px] border border-[#ECE2D8] p-8 lg:min-h-[280px]">
                                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FBEEF3]" style={{ color: ROSE }}><f.icon size={23} strokeWidth={1.5} /></span>
                                <div>
                                    <h3 className="text-[24px] font-normal tracking-[-0.02em]">{f.title}</h3>
                                    <p className="mt-2 text-[15px] leading-[1.65] text-[#7A7067]">{f.text}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </section>

                {/* 4. Comment ça se passe */}
                <section className="bg-[#F8F4EF]">
                    <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
                        <Reveal>
                            <h2 className="text-[40px] font-light leading-[1.05] tracking-[-0.045em] sm:text-[56px]">Comment <span style={{ color: ROSE }}>ça se passe</span></h2>
                        </Reveal>
                        <ol className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                            {STEPS.map((s, i) => (
                                <li key={s.title} className="border-t border-[#E3D8CC] pt-6">
                                    <Reveal delay={i * 0.05}>
                                        <span className="text-[14px] tabular-nums" style={{ color: ROSE }}>Étape {i + 1}</span>
                                        <h3 className="mt-3 text-[22px] font-normal tracking-[-0.02em]">{s.title}</h3>
                                        <p className="mt-2 text-[15px] leading-[1.65] text-[#7A7067]">{s.text}</p>
                                    </Reveal>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                {/* 5. Ce que vous voyez */}
                <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
                    <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                        <h2 className="text-[40px] font-light leading-[1.05] tracking-[-0.045em] sm:text-[56px]">Votre <span style={{ color: ROSE }}>espace sponsor</span></h2>
                        <p className="max-w-sm text-[16px] leading-[1.7] text-[#6B645D]">Pendant toute la campagne, et après sa clôture.</p>
                    </Reveal>
                    <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                        {SEE.map((s, i) => (
                            <Reveal key={s.title} delay={i * 0.05} className="flex gap-4">
                                <s.icon size={22} strokeWidth={1.5} className="mt-1 shrink-0" style={{ color: ROSE }} />
                                <div>
                                    <h3 className="text-[19px] font-normal tracking-[-0.01em]">{s.title}</h3>
                                    <p className="mt-1.5 text-[15px] leading-[1.65] text-[#7A7067]">{s.text}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                    <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
                        {SHOTS.map((s, i) => (
                            <Reveal key={s.src} delay={i * 0.08}>
                                <figure>
                                    <div className="relative overflow-hidden rounded-2xl border border-[#ECE2D8] bg-[#F8F4EF]">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={s.src} alt={`${s.title}, espace sponsor (données de démonstration)`} loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
                                        <span className="absolute left-3 top-3 rounded-full bg-[#14110F]/85 px-3 py-1 text-[11.5px] text-white">Données de démonstration</span>
                                    </div>
                                    <figcaption className="mt-3 text-[14px] text-[#6B645D]">{s.title}</figcaption>
                                </figure>
                            </Reveal>
                        ))}
                    </div>
                </section>

                {/* 6. Bailleurs / Entreprises */}
                <section className="bg-[#F8F4EF]">
                    <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
                        <Reveal>
                            <h2 className="text-[40px] font-light leading-[1.05] tracking-[-0.045em] sm:text-[56px]">Pour qui ?</h2>
                        </Reveal>
                        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-2">
                            {AUDIENCES.map((a, i) => (
                                <Reveal key={a.title} delay={i * 0.08} className="rounded-[26px] bg-white p-8 sm:p-10">
                                    <a.icon size={26} strokeWidth={1.5} style={{ color: ROSE }} />
                                    <h3 className="mt-6 text-[28px] font-normal tracking-[-0.025em]">{a.title}</h3>
                                    <p className="mt-1 text-[14px] text-[#7A7067]">{a.who}</p>
                                    <ul className="mt-7 space-y-4">
                                        {a.points.map((p) => (
                                            <li key={p} className="flex gap-3 text-[15.5px] leading-[1.6] text-[#3A3430]">
                                                <BadgeCheck size={18} strokeWidth={1.6} className="mt-0.5 shrink-0" style={{ color: ROSE }} /> {p}
                                            </li>
                                        ))}
                                    </ul>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 7. Nos garanties */}
                <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
                    <Reveal>
                        <h2 className="text-[40px] font-light leading-[1.05] tracking-[-0.045em] sm:text-[56px]">Nos <span style={{ color: ROSE }}>garanties</span></h2>
                    </Reveal>
                    <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {GUARANTEES.map((g, i) => (
                            <Reveal key={g.title} delay={i * 0.06} className="rounded-[26px] border border-[#ECE2D8] p-7">
                                <g.icon size={23} strokeWidth={1.5} style={{ color: ROSE }} />
                                <h3 className="mt-8 text-[20px] font-normal tracking-[-0.02em]">{g.title}</h3>
                                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#7A7067]">{g.text}</p>
                            </Reveal>
                        ))}
                    </div>
                </section>

                {/* 8. Partenaires */}
                <section className="border-t border-[#ECE6E0]">
                    <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
                        <Reveal>
                            <p className="text-[15px] text-[#6B645D]">Ils accompagnent techniquement et financièrement la plateforme E.doto family.</p>
                        </Reveal>
                        <ul className="mt-10 grid grid-cols-2 items-center gap-8 lg:grid-cols-4">
                            {PARTNERS.map((p) => (
                                <li key={p.name} className="flex h-24 items-center justify-center" title={p.full}>
                                    {p.logo ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img src={p.logo} alt={`Logo ${p.name}`} className={`${p.logoClass} w-auto object-contain`} loading="lazy" />
                                    ) : (
                                        <span className="text-center text-[20px] font-normal leading-[1.2] text-[#14110F]">{p.name}</span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* 9. Tarif + questions */}
                <section className="bg-[#F8F4EF]">
                    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:py-32">
                        <Reveal>
                            <HandCoins size={28} strokeWidth={1.5} style={{ color: ROSE }} />
                            <h2 className="mt-6 text-[40px] font-light leading-[1.05] tracking-[-0.045em] sm:text-[52px]">Tarif sur demande</h2>
                            <p className="mt-5 max-w-md text-[16px] leading-[1.75] text-[#6B645D]">
                                Il dépend de ce que vous financez, du nombre de bénéficiaires et des villes. Parlons de votre projet.
                            </p>
                            <Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#14110F] px-7 py-3.5 text-[15px] transition hover:bg-[#14110F] hover:text-white">
                                Nous contacter <ArrowRight size={17} />
                            </Link>
                        </Reveal>
                        <Reveal delay={0.08}>
                            <h2 className="mb-6 text-[15px] text-[#7A7067]">Questions fréquentes</h2>
                            <Faq />
                        </Reveal>
                    </div>
                </section>

                {/* 10. Appel final */}
                <section className="border-t border-[#ECE6E0]">
                    <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 py-24 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:py-28">
                        <Reveal>
                            <h2 className="max-w-3xl text-[40px] font-light leading-[1.05] tracking-[-0.045em] sm:text-[56px]">
                                Votre prochaine campagne, <span style={{ color: ROSE }}>suivie jusqu’au dernier kit</span>.
                            </h2>
                        </Reveal>
                        <Reveal delay={0.08}>
                            <Link href="/sponsor/inscription" className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-[15px] text-white transition hover:opacity-90" style={{ background: INK }}>
                                Devenir sponsor <ArrowRight size={17} />
                            </Link>
                        </Reveal>
                    </div>
                </section>
            </main>
        </>
    );
}

// Sponsors d'une campagne (01/12/2026) : nom et logo des sponsors qui ont accepté d'apparaître,
// déjà classés par montant par l'API (le montant n'est jamais envoyé au site).
// « compact » : ligne « Offerte par » de la carte (3 au plus puis « + N ») ; sinon bloc du détail.

function SponsorLogo({ s, className }) {
    if (!s.logo_url) return null;
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={s.logo_url} alt={`Logo ${s.name}`} loading="lazy" className={`${className} w-auto max-w-[96px] object-contain`} />;
}

export default function CampaignSponsors({ sponsors, compact = false }) {
    const list = Array.isArray(sponsors) ? sponsors : [];
    if (!list.length) return null;

    if (compact) {
        const shown = list.slice(0, 3);
        const more = list.length - shown.length;
        return (
            <div className="mt-3 flex min-w-0 items-center gap-2.5 text-[12px] text-[#77716B]">
                <span className="shrink-0">Offerte par</span>
                <ul className="flex min-w-0 items-center gap-2.5">
                    {shown.map((s) => (
                        <li key={s.name} className="flex min-w-0 items-center" title={s.name}>
                            {s.logo_url ? (
                                <SponsorLogo s={s} className="h-6" />
                            ) : (
                                <span className="truncate font-medium text-[#161412]">{s.name}</span>
                            )}
                        </li>
                    ))}
                </ul>
                {more > 0 && <span className="shrink-0 tabular-nums">+ {more}</span>}
            </div>
        );
    }

    // Détail : grille seule, placée par CampaignDetail dans sa section « Avec le soutien de »
    return (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {list.map((s) => (
                <li key={s.name} className="flex min-h-[92px] flex-col items-center justify-center gap-2 rounded-xl bg-[#F7F4F0] px-3 py-4 text-center">
                    <SponsorLogo s={s} className="h-10" />
                    <span className="line-clamp-2 text-[13px] font-medium leading-tight text-[#161412]">{s.name}</span>
                </li>
            ))}
        </ul>
    );
}

"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, Trash2, MapPin } from "lucide-react";
import toast from "react-hot-toast";
import { API, api, token } from "../pickup-dashboard/api";
import { Card } from "../pickup-dashboard/ui";
import { usePlatformSettings } from "../../lib/platformSettings";

const TYPES = ["image/jpeg", "image/png", "image/webp"];

/**
 * Nom et logo sur les campagnes (01/12/2026), dans « Mon organisation » :
 * logo (image entière, JPEG, PNG ou WebP), case « Afficher… » et aperçu de la carte d'une campagne.
 * onChanged() : recharge la fiche du sponsor (GET sponsor/me).
 */
export default function SponsorVisibility({ sponsor, onChanged }) {
    const input = useRef(null);
    const [busy, setBusy] = useState(null); // "logo" | "remove" | "toggle"
    const [logo, setLogo] = useState(sponsor?.logo_url ?? null);
    const [shown, setShown] = useState(!!sponsor?.show_publicly);
    const maxMb = usePlatformSettings()["files.photo_max_mb"];

    const send = async (file) => {
        if (!file) return;
        if (!TYPES.includes(file.type)) return toast.error("Format non accepté : choisissez un logo JPEG, PNG ou WebP.");
        if (maxMb && file.size > maxMb * 1024 * 1024) return toast.error(`Logo trop lourd : ${maxMb} Mo au maximum.`);
        setBusy("logo");
        try {
            const form = new FormData();
            form.append("logo", file);
            const t = token();
            const res = await fetch(`${API}/sponsor/logo`, { method: "POST", headers: t ? { Authorization: `Bearer ${t}` } : {}, body: form });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(Array.isArray(data?.message) ? data.message[0] : data?.message || "Le logo n'a pas pu être enregistré.");
            setLogo(data.logo_url);
            toast.success(data.message || "Logo enregistré.");
            onChanged?.();
        } catch (e) {
            toast.error(e.message);
        } finally {
            setBusy(null);
            if (input.current) input.current.value = "";
        }
    };

    const remove = async () => {
        setBusy("remove");
        try {
            const r = await api("sponsor/logo", { method: "DELETE" });
            setLogo(null);
            toast.success(r.message);
            onChanged?.();
        } catch (e) {
            toast.error(e.message);
        } finally {
            setBusy(null);
        }
    };

    const toggle = async () => {
        const next = !shown;
        setBusy("toggle");
        try {
            const r = await api("sponsor/visibility", { method: "PATCH", body: JSON.stringify({ show_publicly: next }) });
            setShown(r.show_publicly);
            toast.success(r.message);
            onChanged?.();
        } catch (e) {
            toast.error(e.message);
        } finally {
            setBusy(null);
        }
    };

    return (
        <Card className="p-6 sm:p-8">
            <h2 className="font-serif text-lg text-[#1A1814]">Votre nom sur les campagnes</h2>
            <p className="mt-1 text-sm text-[#6B655D]">
                Sur la page Campagnes, votre nom et votre logo peuvent apparaître sur chaque campagne que vous soutenez. Le montant de votre contribution n’est jamais affiché.
            </p>

            <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-6 sm:grid-cols-2">
                <div>
                    <p className="text-xs text-[#8A837A]">Logo</p>
                    <div className="mt-2 flex h-32 items-center justify-center rounded-2xl border border-dashed border-[#E6E2DC] bg-[#FAF8F5] p-4">
                        {logo ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={logo} alt={`Logo ${sponsor?.name || ""}`} className="max-h-full max-w-full object-contain" />
                        ) : (
                            <span className="text-sm text-[#8A837A]">Aucun logo</span>
                        )}
                    </div>
                    <input ref={input} type="file" accept={TYPES.join(",")} className="hidden" onChange={(e) => send(e.target.files?.[0])} />
                    <div className="mt-3 flex flex-wrap gap-2">
                        <button type="button" onClick={() => input.current?.click()} disabled={!!busy}
                            className="inline-flex items-center gap-2 rounded-2xl border border-[#E6E2DC] px-4 py-2.5 text-sm text-[#1A1814] hover:border-[#1A1814] disabled:opacity-50">
                            {busy === "logo" ? <Loader2 size={15} className="animate-spin" /> : <ImagePlus size={15} />} {logo ? "Remplacer le logo" : "Ajouter un logo"}
                        </button>
                        {logo && (
                            <button type="button" onClick={remove} disabled={!!busy}
                                className="inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm text-[#6B655D] hover:text-[#B42318] disabled:opacity-50">
                                {busy === "remove" ? <Loader2 size={15} className="animate-spin" /> : <Trash2 size={15} />} Retirer
                            </button>
                        )}
                    </div>
                    <p className="mt-2 text-xs text-[#8A837A]">JPEG, PNG ou WebP{maxMb ? `, ${maxMb} Mo au maximum` : ""}. Le logo est affiché en entier, sans recadrage ; un fond transparent rend mieux.</p>
                </div>

                <div>
                    <p className="text-xs text-[#8A837A]">Aperçu sur une carte de campagne</p>
                    <div className={`mt-2 rounded-2xl border border-[#E7E2DC] bg-white p-4 transition ${shown ? "" : "opacity-50"}`}>
                        <p className="text-[12px] font-medium text-[#B8336A]">En cours</p>
                        <p className="mt-1 text-[20px] font-semibold leading-tight text-[#161412]">Nom de la campagne</p>
                        <p className="mt-1 flex items-center gap-1.5 text-[12px] text-[#77716B]"><MapPin size={12} /> Cotonou</p>
                        <div className="mt-3 flex items-center gap-2.5 text-[12px] text-[#77716B]">
                            <span>Offerte par</span>
                            {logo ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={logo} alt="" className="h-6 w-auto max-w-[96px] object-contain" />
                            ) : (
                                <span className="font-medium text-[#161412]">{sponsor?.name}</span>
                            )}
                        </div>
                    </div>
                    {!shown && <p className="mt-2 text-xs text-[#8A837A]">Masqué : cette ligne n’apparaît pas sur vos campagnes.</p>}
                </div>
            </div>

            <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-2xl bg-[#FAF8F5] p-4">
                <input type="checkbox" checked={shown} disabled={busy === "toggle"} onChange={toggle} className="mt-0.5 h-4 w-4 accent-[#1A1814]" />
                <span className="text-sm text-[#1A1814]">
                    Afficher mon nom et mon logo sur les campagnes que je soutiens
                    <span className="mt-0.5 block text-xs text-[#8A837A]">Vous pouvez changer d’avis à tout moment.</span>
                </span>
            </label>
        </Card>
    );
}

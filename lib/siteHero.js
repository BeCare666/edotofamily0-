"use client"

import { useEffect, useState } from "react"

// Image du hero de l'accueil réglée par le super admin (02/12/2026) : admin → Paramètres → Image d'accueil.
// Lue une seule fois par page (GET /site-hero). En attendant, si l'API ne répond pas ou si une image est vide :
// image d'origine du site (components/home/vitrine/HeroVitrine.tsx).
export const SITE_HERO_DEFAULTS = { desktop_url: null, mobile_url: null }

// Seules les images envoyées par l'admin (Cloudinary) sont acceptées
const cloudinary = (u) => (typeof u === "string" && u.startsWith("https://res.cloudinary.com/") ? u : null)

let cache = null
let pending = null

function load() {
    if (cache) return Promise.resolve(cache)
    if (!pending) {
        pending = fetch(`${process.env.NEXT_PUBLIC_REST_API_ENDPOINT}/site-hero`)
            .then((res) => (res.ok ? res.json() : null))
            .then((data) => {
                cache = { desktop_url: cloudinary(data?.desktop_url), mobile_url: cloudinary(data?.mobile_url) }
                return cache
            })
            .catch(() => SITE_HERO_DEFAULTS)
            .finally(() => { pending = null })
    }
    return pending
}

export function useSiteHero() {
    const [hero, setHero] = useState(cache || SITE_HERO_DEFAULTS)
    useEffect(() => {
        let alive = true
        load().then((v) => { if (alive) setHero(v) })
        return () => { alive = false }
    }, [])
    return hero
}

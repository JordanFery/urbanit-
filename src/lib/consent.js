// Gestion du choix du visiteur concernant les cookies de mesure d'audience.

const STORAGE_KEY = "urbanites-consent";
// Au-delà de cette durée, on redemande le consentement (recommandation CNIL : environ 6 mois).
const MAX_AGE_MS = 182 * 24 * 60 * 60 * 1000;

// Événements internes : choix modifié / demande de réouverture du bandeau
export const CONSENT_CHANGED = "consent:changed";
export const CONSENT_OPEN = "consent:open";

// Renvoie { analytics: boolean, date } ou null si aucun choix valide n'est enregistré.
export function readConsent() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        const consent = JSON.parse(raw);
        if (typeof consent.analytics !== "boolean") return null;
        if (Date.now() - new Date(consent.date).getTime() > MAX_AGE_MS) return null;
        return consent;
    } catch {
        return null;
    }
}

export function saveConsent(analytics) {
    const consent = { analytics, date: new Date().toISOString() };
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
    } catch {
        // Stockage indisponible (navigation privée stricte) : le choix vaut pour la visite en cours.
    }
    window.dispatchEvent(new CustomEvent(CONSENT_CHANGED, { detail: consent }));
}

export function openConsentBanner() {
    window.dispatchEvent(new Event(CONSENT_OPEN));
}

// Supprime les cookies déposés par Google Analytics (_ga, _ga_XXXX).
export function deleteAnalyticsCookies() {
    const host = window.location.hostname;
    document.cookie.split(";").forEach((cookie) => {
        const name = cookie.split("=")[0].trim();
        if (!name.startsWith("_ga")) return;
        const expired = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
        document.cookie = expired;
        document.cookie = `${expired}; domain=${host}`;
        document.cookie = `${expired}; domain=.${host}`;
    });
}

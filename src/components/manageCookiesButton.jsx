'use client';
import { openConsentBanner } from "@/lib/consent";

// Lien de pied de page permettant de modifier ou retirer son choix à tout moment
export default function ManageCookiesButton({ className = "" }) {
    return (
        <button type="button" onClick={openConsentBanner} className={`cursor-pointer underline ${className}`}>
            Gestion des cookies
        </button>
    );
}

'use client';
import Link from "next/link";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { GA_ID } from "@/lib/site";
import {
    CONSENT_CHANGED,
    CONSENT_OPEN,
    deleteAnalyticsCookies,
    readConsent,
    saveConsent,
} from "@/lib/consent";

const DISABLE_KEY = `ga-disable-${GA_ID}`;
// Durée de vie des cookies Google limitée à 13 mois (maximum CNIL ; 2 ans par défaut chez Google)
const GA_CONFIG = { cookie_expires: 13 * 30 * 24 * 60 * 60 };

export default function CookieConsent() {
    // undefined : pas encore lu (rendu serveur) ; null : aucun choix ; sinon { analytics }
    const [consent, setConsent] = useState(undefined);
    const [open, setOpen] = useState(false);
    // Passe à true une fois le script Google chargé pendant la visite
    const gaLoaded = useRef(false);

    // Lecture du choix enregistré au chargement de la page
    useEffect(() => {
        const saved = readConsent();
        setConsent(saved);
        setOpen(saved === null);

        const onChange = (e) => setConsent(e.detail);
        const onOpen = () => setOpen(true);
        window.addEventListener(CONSENT_CHANGED, onChange);
        window.addEventListener(CONSENT_OPEN, onOpen);
        return () => {
            window.removeEventListener(CONSENT_CHANGED, onChange);
            window.removeEventListener(CONSENT_OPEN, onOpen);
        };
    }, []);

    // Active ou coupe Google Analytics selon le choix
    const analytics = consent?.analytics === true;
    useEffect(() => {
        if (consent === undefined) return;
        window[DISABLE_KEY] = !analytics;
        if (analytics) {
            // Script déjà chargé plus tôt dans la visite (accord → refus → accord) : on relance la mesure.
            // Au premier accord, c'est le script d'initialisation qui envoie la page vue.
            if (gaLoaded.current && typeof window.gtag === "function") window.gtag("config", GA_ID, GA_CONFIG);
        } else {
            deleteAnalyticsCookies();
        }
    }, [consent, analytics]);

    const choose = (value) => {
        saveConsent(value);
        setOpen(false);
    };

    return (
        <>
            {analytics && (
                <>
                    <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive"
                        onLoad={() => { gaLoaded.current = true; }}
                    />
                    <Script id="ga-init" strategy="afterInteractive">
                        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GA_ID}', ${JSON.stringify(GA_CONFIG)});`}
                    </Script>
                </>
            )}

            {open && (
                <div
                    role="dialog"
                    aria-labelledby="cookie-title"
                    aria-describedby="cookie-text"
                    className="fixed inset-x-0 bottom-0 z-[100] p-4"
                >
                    <div className="mx-auto max-w-3xl rounded-2xl bg-[var(--color-blancCasse)] text-[var(--color-font)] shadow-2xl border border-black/10 p-5 md:p-6">
                        <p id="cookie-title" className="text-lg font-bold mb-2">Gestion des cookies</p>
                        <p id="cookie-text" className="text-sm leading-relaxed">
                            Nous souhaitons utiliser des cookies de mesure d&apos;audience (Google Analytics) pour
                            comprendre comment le site est consulté. Ils ne sont déposés qu&apos;avec votre accord.
                            Vous pouvez modifier votre choix à tout moment via le lien « Gestion des cookies » en bas de page.{" "}
                            <Link href="/confidentialite" className="underline font-semibold">
                                En savoir plus
                            </Link>
                        </p>
                        <div className="mt-4 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => choose(false)}
                                className="cursor-pointer rounded-full px-6 py-2 font-bold bg-[var(--color-button)] text-[var(--color-font)] hover:bg-[var(--color-buttonHover)] hover:text-[var(--color-fontHover)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--color-buttonHover)] focus-visible:ring-offset-2 transition duration-300"
                            >
                                Tout refuser
                            </button>
                            <button
                                type="button"
                                onClick={() => choose(true)}
                                className="cursor-pointer rounded-full px-6 py-2 font-bold bg-[var(--color-button)] text-[var(--color-font)] hover:bg-[var(--color-buttonHover)] hover:text-[var(--color-fontHover)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--color-buttonHover)] focus-visible:ring-offset-2 transition duration-300"
                            >
                                Tout accepter
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

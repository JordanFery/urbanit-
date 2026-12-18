import { SITE_URL } from "@/lib/site";

// Génère /robots.txt
export default function robots() {
    return {
        rules: [
            // Outil de recherche de ChatGPT : autorisé explicitement
            { userAgent: "OAI-SearchBot", allow: "/" },
            // Tous les autres robots (Google, Bing…)
            { userAgent: "*", allow: "/" },
        ],
        sitemap: `${SITE_URL}/sitemap.xml`,
    };
}

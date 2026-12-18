import { SITE_URL } from "@/lib/site";

// Génère /sitemap.xml : la liste des pages à faire découvrir aux moteurs de recherche
export default function sitemap() {
    return [
        {
            url: SITE_URL,
            changeFrequency: "monthly",
            priority: 1,
        },
        {
            url: `${SITE_URL}/contact`,
            changeFrequency: "yearly",
            priority: 0.5,
        },
        {
            url: `${SITE_URL}/confidentialite`,
            changeFrequency: "yearly",
            priority: 0.1,
        },
    ];
}

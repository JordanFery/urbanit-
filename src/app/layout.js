import { Poppins } from "next/font/google";
import "./globals.css";
import "./index.css";
import { SITE_URL } from "@/lib/site";
import CookieConsent from "@/components/cookieConsent";

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'], // tu choisis les variantes nécessaires
  display: 'swap',
})

const description =
  "URBANITÉS, résidence neuve à Montpellier, quartier de la Pompignane : logements à vendre à l'angle de l'avenue Alphonse Juin et de la rue Marie Durand, proches des écoles, commerces et transports.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "URBANITÉS – Résidence neuve à Montpellier Pompignane",
    template: "%s | URBANITÉS Montpellier",
  },
  description,
  alternates: { canonical: "/" },
  // Vérification de propriété Google Search Console
  verification: { google: "-T_hPgIZfnRz_fZqiw-nniFWBvwSdUd9jIvoqr1IKjw" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: "URBANITÉS",
    title: "URBANITÉS – Résidence neuve à Montpellier Pompignane",
    description,
    images: [{ url: "/Batiment.jpg", width: 2000, height: 2000, alt: "Perspective de la résidence URBANITÉS" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={poppins.className}>
      <body
        className='antialiased'
      >
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}

import Header from "@/app/Frontend/Components/Header/header"
import Footer from "../Frontend/Components/Footer/footer"
import { Contact } from "@/app/Frontend/Components/Contact/contact"

export const metadata = {
    title: "Contact",
    description: "Contactez-nous pour en savoir plus sur les logements de la résidence URBANITÉS à Montpellier Pompignane.",
    alternates: { canonical: "/contact" },
}

export default function ContactForm() {

    return (
        <>
            <Header />
            <Contact />
            <Footer />
        </>
    )
}
import Header from "@/app/Frontend/Components/Header/header"
import Footer from "@/app/Frontend/Components/Footer/footer"
import ManageCookiesButton from "@/components/manageCookiesButton"

export const metadata = {
    title: "Mentions légales et confidentialité",
    description: "Mentions légales, politique de confidentialité et gestion des cookies du site de la résidence URBANITÉS.",
    alternates: { canonical: "/confidentialite" },
}

function Section({ title, children }) {
    return (
        <section className="mt-10">
            <h2 className="text-[var(--color-title)] font-semibold text-2xl md:text-3xl mb-4">{title}</h2>
            <div className="space-y-3 leading-relaxed">{children}</div>
        </section>
    )
}

export default function Confidentialite() {
    return (
        <>
            <Header />
            <main className="bg-[var(--color-bg1)] text-[var(--color-font)] px-4">
                <div className="max-w-3xl mx-auto pt-32 pb-16">
                    <h1 className="text-[var(--color-title)] font-semibold md:text-5xl text-3xl">
                        Mentions légales et confidentialité
                    </h1>

                    <Section title="Éditeur du site">
                        <p>
                            KALELITHOS<br />
                            Immeuble Le Belem – 355 rue Vendémiaire, 34000 Montpellier<br />
                            Tél. 04 67 65 64 12<br />
                            SIRET 492 876 958 00017 – RCS Montpellier<br />
                            Capital social : 500 000 €
                        </p>
                        <p>Directeur de la publication et responsable de la rédaction : Bertrand de Gouttes</p>
                        <p>Conception et réalisation du site : Jordan Fery</p>
                    </Section>

                    <Section title="Hébergement">
                        <p>
                            Vercel Inc.<br />
                            440 N Barranca Ave #4133, Covina, CA 91723, États-Unis<br />
                            vercel.com
                        </p>
                    </Section>

                    <Section title="Données personnelles">
                        <p>
                            KALELITHOS, en sa qualité de responsable de traitement, traite les données que vous
                            transmettez via le formulaire de contact (nom, prénom, e-mail, téléphone, message) afin de
                            répondre à votre demande concernant votre recherche immobilière et d&apos;assurer le suivi
                            de ses actions commerciales. Ce traitement est fondé sur l&apos;intérêt légitime de
                            KALELITHOS à répondre aux demandes qui lui sont adressées. L&apos;inscription à la
                            newsletter repose sur votre consentement, que vous pouvez retirer à tout moment.
                        </p>
                        <p>
                            Vos données sont destinées à un usage interne. Elles peuvent être rendues accessibles à nos
                            prestataires techniques (notamment le service d&apos;envoi d&apos;e-mails EmailJS utilisé
                            par le formulaire), dans le cadre et pour les seuls besoins de leur mission. Ils sont soumis
                            à une obligation de confidentialité et ne peuvent utiliser vos données qu&apos;en conformité
                            avec nos dispositions contractuelles et la législation applicable.
                        </p>
                        <p>Elles sont conservées pendant une durée maximale de 3 ans à compter de votre dernier contact.</p>
                    </Section>

                    <Section title="Cookies et mesure d'audience">
                        <p>
                            Avec votre accord, ce site utilise <strong>Google Analytics</strong> (Google Ireland Ltd)
                            pour mesurer sa fréquentation et comprendre comment il est consulté : pages vues, durée de
                            visite, type d&apos;appareil, ville approximative de connexion. Ces informations sont
                            statistiques et ne servent pas à vous identifier.
                        </p>
                        <p>
                            Ces cookies (<code>_ga</code>, <code>_ga_*</code>) ne sont déposés qu&apos;après avoir
                            cliqué sur « Tout accepter ». Ils sont conservés 13 mois au maximum, et les statistiques
                            associées 14 mois. Des données peuvent être transférées aux États-Unis : Google est certifié
                            au cadre de protection des données UE–États-Unis (Data Privacy Framework).
                        </p>
                        <p>
                            Votre choix (acceptation ou refus) est enregistré dans votre navigateur pendant 6 mois, afin
                            de ne pas vous reposer la question à chaque visite. Aucun autre cookie publicitaire ou de
                            réseau social n&apos;est déposé.
                        </p>
                        <p>
                            Vous pouvez modifier ou retirer votre choix à tout moment :{" "}
                            <ManageCookiesButton className="font-semibold text-[var(--color-font)]" />.
                        </p>
                    </Section>

                    <Section title="Vos droits">
                        <p>
                            Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement,
                            d&apos;opposition et de limitation du traitement de vos données. Pour les exercer, ou pour
                            toute question, contactez notre DPO : {" "}
                            <a href="mailto:b.de.gouttes@kalelithos.fr" className="underline font-semibold">
                                b.de.gouttes@kalelithos.fr
                            </a>{" "}
                            ou par courrier : KALELITHOS, Immeuble Le Belem, 355 rue Vendémiaire, 34000 Montpellier.
                        </p>
                        <p>
                            En cas de difficulté non résolue, vous pouvez saisir la CNIL – 3 place de Fontenoy, TSA
                            80715, 75334 Paris Cedex 07 –{" "}
                            <a href="https://www.cnil.fr" className="underline font-semibold">www.cnil.fr</a>.
                        </p>
                    </Section>
                </div>
            </main>
            <Footer />
        </>
    )
}

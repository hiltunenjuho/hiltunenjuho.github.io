import { useEffect, useRef } from "react";
import { useSitePreferences } from "../sitePreferences";

type SiteDialog = "general" | "analytics";

interface SiteDialogsProps {
  dialogStack: SiteDialog[];
  onCloseTop: () => void;
  onOpenAnalytics: () => void;
}

const updatedDate = {
  fi: "Päivitetty 28.11.2026",
  en: "Last updated 28 November 2026",
} as const;

const dialogClassName =
  "fixed inset-0 m-auto box-border w-[min(760px,calc(100%-2rem))] max-w-none max-h-[min(82dvh,58rem)] overflow-y-auto rounded-[18px] border border-primary/45 bg-surface p-[clamp(1.25rem,4vw,2rem)] font-clarity text-[.95rem] leading-[1.6] text-text-primary opacity-0 shadow-[0_24px_80px_rgba(0,0,0,0.65)] transition-[opacity,transform,display,overlay] duration-380 ease-[cubic-bezier(.22,.61,.36,1)] translate-y-3 scale-[.985] open:translate-y-0 open:scale-100 open:opacity-100 motion-reduce:transition-none [scrollbar-gutter:stable]";

export function SiteDialogs({
  dialogStack,
  onCloseTop,
  onOpenAnalytics,
}: SiteDialogsProps) {
  const { locale } = useSitePreferences();
  const isFinnish = locale === "fi";
  const generalDialogRef = useRef<HTMLDialogElement>(null);
  const analyticsDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const generalDialog = generalDialogRef.current;
    const analyticsDialog = analyticsDialogRef.current;
    if (!generalDialog || !analyticsDialog) {
      throw new Error("Site information dialogs were not mounted.");
    }

    const shouldShowGeneral = dialogStack.includes("general");
    const shouldShowAnalytics = dialogStack.includes("analytics");

    if (shouldShowGeneral && !generalDialog.open) {
      generalDialog.showModal();
    } else if (!shouldShowGeneral && generalDialog.open) {
      generalDialog.close();
    }

    if (shouldShowAnalytics && !analyticsDialog.open) {
      analyticsDialog.showModal();
    } else if (!shouldShowAnalytics && analyticsDialog.open) {
      analyticsDialog.close();
    }
  }, [dialogStack]);

  function handleCancel(event: React.SyntheticEvent<HTMLDialogElement, Event>) {
    event.preventDefault();
    onCloseTop();
  }

  function handleBackdropClick(event: React.MouseEvent<HTMLDialogElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const clickedOutside =
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom;

    if (clickedOutside) {
      onCloseTop();
    }
  }

  return (
    <>
      <dialog
        className={dialogClassName}
        data-site-dialog
        ref={generalDialogRef}
        aria-labelledby="generalInfoTitle"
        onCancel={handleCancel}
        onClick={handleBackdropClick}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <h2
            className="m-0 font-serif text-[clamp(1.4rem,4vw,2rem)] leading-[1.2] text-text-primary"
            id="generalInfoTitle"
          >
            {isFinnish ? "Tietoa sivustosta" : "About this website"}
          </h2>
          <button
            className="box-border grid h-10 w-10 flex-none cursor-pointer place-items-center rounded-full border border-(--border-subtle) bg-surface-raised p-0 text-text-primary focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary"
            type="button"
            aria-label={isFinnish ? "Sulje" : "Close"}
            onClick={onCloseTop}
          >
            <svg
              className="block h-4 w-4 fill-none stroke-current stroke-2 [stroke-linecap:round]"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <div className="grid gap-[1.1rem] [&_section]:grid [&_section]:gap-[.35rem] [&_h3]:m-0 [&_h3]:text-base [&_h3]:text-primary [&_p]:m-0 [&_p]:text-text-muted [&_a]:text-primary [&_a]:underline-offset-[.2em] [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-[3px] [&_a:focus-visible]:outline-primary">
          <section>
            <h3>{isFinnish ? "Kuka Juho Hiltunen on?" : "Who is Juho Hiltunen?"}</h3>
            <p>
              {isFinnish
                ? "Olen ohjelmistokehittäjä, joka rakentaa käytännöllisiä sovelluksia, automaatioita ja integraatioita."
                : "I am a software developer who builds practical applications, automations, and integrations."}
            </p>
          </section>
          <section>
            <h3>{isFinnish ? "Miksi sivusto on tehty?" : "Why was this site built?"}</h3>
            <p>
              {isFinnish
                ? "Portfolio esittelee valikoituja projektejani ja tekee yhteydenotosta helppoa."
                : "This portfolio presents selected projects and makes it easy to get in touch."}
            </p>
          </section>
          <section>
            <h3>{isFinnish ? "Mitä sivustolta löytyy?" : "What is on the site?"}</h3>
            <p>
              {isFinnish
                ? "Etusivu, tietoa minusta, projektit ja yhteystiedot. Sisältö on saatavilla suomeksi ja englanniksi."
                : "Home, information about me, projects, and contact details. The site is available in Finnish and English."}
            </p>
          </section>
          <section>
            <h3>{isFinnish ? "Miten sivusto on rakennettu?" : "How is the site built?"}</h3>
            <p>
              {isFinnish
                ? "Sivusto on toteutettu Reactilla, TypeScriptillä ja Vitellä. GitHub Actions rakentaa sen, ja se julkaistaan staattisena sivustona GitHub Pagesissa."
                : "The site is built with React, TypeScript, and Vite. GitHub Actions builds it, and it is published as a static site on GitHub Pages."}
            </p>
          </section>
          <section>
            <h3>{isFinnish ? "Analytiikka" : "Analytics"}</h3>
            <p>
              {isFinnish
                ? "Sivuston käytöstä kerätään rajattuja tilastotietoja Umamin avulla."
                : "Limited usage statistics are collected with Umami."}
            </p>
            <button
              className="justify-self-start cursor-pointer border-0 bg-transparent p-0 text-left font-inherit text-primary underline underline-offset-[.2em] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary"
              type="button"
              aria-haspopup="dialog"
              onClick={onOpenAnalytics}
            >
              {isFinnish ? "Lue analytiikasta ja tietosuojasta" : "Read about analytics and privacy"}
            </button>
          </section>
        </div>
      </dialog>

      <dialog
        className={dialogClassName}
        data-site-dialog
        ref={analyticsDialogRef}
        aria-labelledby="analyticsInfoTitle"
        onCancel={handleCancel}
        onClick={handleBackdropClick}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <h2
            className="m-0 font-serif text-[clamp(1.4rem,4vw,2rem)] leading-[1.2] text-text-primary"
            id="analyticsInfoTitle"
          >
            {isFinnish ? "Analytiikka ja tietosuoja" : "Analytics & privacy"}
          </h2>
          <button
            className="box-border grid h-10 w-10 flex-none cursor-pointer place-items-center rounded-full border border-(--border-subtle) bg-surface-raised p-0 text-text-primary focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary"
            type="button"
            aria-label={isFinnish ? "Sulje" : "Close"}
            onClick={onCloseTop}
          >
            <svg
              className="block h-4 w-4 fill-none stroke-current stroke-2 [stroke-linecap:round]"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <div className="grid gap-[1.1rem] [&_section]:grid [&_section]:gap-[.35rem] [&_h3]:m-0 [&_h3]:text-base [&_h3]:text-primary [&_p]:m-0 [&_p]:text-text-muted [&_a]:text-primary [&_a]:underline-offset-[.2em] [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-[3px] [&_a:focus-visible]:outline-primary">
          <p className="text-[.82rem]">{updatedDate[locale]}</p>
          <p>
            {isFinnish
              ? "Tämän sivuston kävijätilastojen mittaamiseen käytetään Umami Cloud -palvelua. Tarkoituksena on ymmärtää sivuston käyttöä ja parantaa sitä. Käsittelyn oikeusperusteena on rekisterinpitäjän oikeutettu etu sivuston käytön mittaamiseen."
              : "This website uses Umami Cloud to measure visitor statistics and understand how the site is used. The legal basis is the controller's legitimate interest in measuring website usage."}
          </p>
          <p>
            {isFinnish ? "Rekisterinpitäjä on Juho M. Hiltunen. Tietosuojaan liittyvissä pyynnöissä voit ottaa yhteyttä osoitteeseen " : "The controller is Juho M. Hiltunen. For privacy requests, contact "}
            <a href="mailto:juho.m.hiltunen@gmail.com">juho.m.hiltunen@gmail.com</a>.
          </p>
          <p>
            {isFinnish
              ? "Analytiikassa voidaan käsitellä katseltuja sivuja, sivun otsikkoa, viittaavaa osoitetta, selaimen ja käyttöjärjestelmän tyyppiä, laitetyyppiä, näytön kokoa, selaimen kieltä sekä karkeaa sijaintia, kuten maata. Umami muodostaa käyntien ryhmittelyyn pseudonyymin istuntotunnisteen."
              : "Analytics may process pages viewed, page title, referring address, browser and operating system, device type, screen size, browser language, and approximate location such as country. Umami creates a pseudonymous session identifier to group visits."}
          </p>
          <p>
            {isFinnish
              ? "Umami ei käytä seurantaan evästeitä eikä seuraa kävijää eri verkkosivustojen välillä. Istuntotunniste muodostetaan oletuksena muun muassa verkkosivuston tunnisteesta, IP-osoitteesta, selaimen tiedoista ja vaihtuvasta suolasta. IP-osoite käsitellään tunnisteen ja karkean sijainnin muodostamiseksi, mutta sitä ei tallenneta tavallisena kenttänä analytiikkatietueisiin. IP-osoitteita voidaan käsitellä palvelun toiminta- ja tietoturvalokeissa Umamin käytäntöjen mukaan. Pseudonyymi tunniste ei tarkoita täydellistä anonymiteettiä."
              : "Umami does not use tracking cookies or track visitors across websites. By default, the session identifier is generated using, among other things, the website ID, IP address, browser information, and a rotating salt. The IP address is processed to generate the identifier and approximate location, but is not stored as a standard field in analytics records. IP addresses may be processed in operational and security logs under Umami's policies. A pseudonymous identifier does not mean complete anonymity."}
          </p>
          <p>
            {isFinnish
              ? "Analytiikkatiedot välitetään Umami Cloudille palvelun tuottamista varten. Säilytysaika määräytyy käytössä olevan tilauksen ja palvelun ehtojen mukaan."
              : "Analytics data is sent to Umami Cloud to provide the service. Retention depends on the plan in use and the service terms."}
          </p>
          <p>
            {isFinnish
              ? "Voit pyytää pääsyä tietoihin, niiden oikaisua tai poistamista sekä vastustaa käsittelyä ottamalla yhteyttä rekisterinpitäjään. Voit myös tehdä valituksen Tietosuojavaltuutetun toimistolle."
              : "You may request access, correction, or deletion of your data, or object to the processing, by contacting the controller. You may also lodge a complaint with the Office of the Data Protection Ombudsman of Finland."}{" "}
            <a href="https://tietosuoja.fi/" target="_blank" rel="noopener noreferrer">
              {isFinnish ? "Tietosuojavaltuutetun toimisto" : "Office of the Data Protection Ombudsman"}
            </a>
            .
          </p>
          <nav className="flex flex-wrap gap-x-4 gap-y-2" aria-label={isFinnish ? "Lisätietoja" : "Further information"}>
            <a href="https://docs.umami.is/docs/metric-definitions" target="_blank" rel="noopener noreferrer">
              {isFinnish ? "Umamin mittarit ja käsittely" : "Umami metrics and processing"}
            </a>
            <a href="https://docs.umami.is/docs/cloud/faq" target="_blank" rel="noopener noreferrer">
              {isFinnish ? "Umami Cloudin säilytysajat" : "Umami Cloud retention periods"}
            </a>
            <a href="https://umami.is/privacy" target="_blank" rel="noopener noreferrer">
              {isFinnish ? "Umamin tietosuojakäytäntö" : "Umami privacy policy"}
            </a>
            <a href="https://umami.is/dpa" target="_blank" rel="noopener noreferrer">
              {isFinnish ? "Tietojenkäsittelysopimus" : "Data processing agreement"}
            </a>
          </nav>
          {dialogStack.includes("general") && (
            <button
              className="justify-self-start cursor-pointer border-0 bg-transparent p-0 text-left font-inherit text-primary underline underline-offset-[.2em] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary"
              type="button"
              onClick={onCloseTop}
            >
              {isFinnish ? "Takaisin sivuston tietoihin" : "Back to site information"}
            </button>
          )}
        </div>
      </dialog>
    </>
  );
}

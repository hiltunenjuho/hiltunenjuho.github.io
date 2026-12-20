import { TechBadge } from "../components/TechBadge";
import type { Technology } from "../components/TechBadge";
import { useSitePreferences } from "../sitePreferences";

type TechStackCategory = "languages" | "frontend" | "backend" | "data" | "testingTools";

const techStackCategoryLabels: Record<TechStackCategory, { fi: string; en: string }> = {
  languages: { fi: "Ohjelmointikielet", en: "Languages" },
  frontend: { fi: "Frontend ja mobiili", en: "Frontend and mobile" },
  backend: { fi: "Backend ja rajapinnat", en: "Backend and APIs" },
  data: { fi: "Data ja tietokannat", en: "Data and databases" },
  testingTools: { fi: "Testaus ja työkalut", en: "Testing and tools" },
};

const techStackCategories: Record<TechStackCategory, Technology[]> = {
  languages: ["JavaScript", "TypeScript", "Python", "C#", "Swift", "SQL"],
  frontend: [
    "React",
    "Vite",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "PWA",
    "React Router",
    "SwiftUI",
    "TanStack Query",
    "Transformers.js",
    "Web Workers",
    "WebRTC",
    "Canvas API",
  ],
  backend: [
    ".NET",
    "ASP.NET Core",
    "Node.js",
    "Google OAuth 2.0",
    "OpenAPI",
    "REST APIs",
    "Cloudflare Workers",
    "JWT",
    "Groq",
  ],
  data: ["Entity Framework Core", "PostgreSQL", "Neon"],
  testingTools: [
    "Docker",
    "Git",
    "GitHub",
    "GitHub Actions",
    "Wrangler",
    "xUnit",
    "Playwright",
    "Vitest",
    "Render",
  ],
};

export function AboutPage() {
  const { locale } = useSitePreferences();
  const isFinnish = locale === "fi";
  const aboutCards = isFinnish
    ? [
      <>
        <p className="m-0 mb-[1.4em] text-[.75em] font-bold tracking-[.12em] text-primary">01 / FULL STACK</p>
        <h2 className="m-0 mb-[.8em] text-[clamp(1.3em,3.6vw,1.7em)] leading-[1.2] font-bold text-text-primary font-serif text-balance">
          Käyttöliittymästä <span className="yellowText pulsingText">taustapalveluihin</span>
        </h2>
        <p>
          Rakennan kokonaisia sovellusratkaisuja: käyttöliittymiä, rajapintoja, taustapalveluita ja
          dataa käsitteleviä toimintoja.
        </p>
        <p>
          Tavoitteeni on jatkuvasti syventää osaamistani ja työkalupakkiani. Nautin kunnon haasteesta, joka mahdollistaa samalla erittäin nopean oppimiskykyni.
        </p>
      </>,
      <>
        <p className="m-0 mb-[1.4em] text-[.75em] font-bold tracking-[.12em] text-primary">02 / LIIKETOIMINTAYMMÄRRYS</p>
        <h2 className="m-0 mb-[.8em] text-[clamp(1.3em,3.6vw,1.7em)] leading-[1.2] font-bold text-text-primary font-serif text-balance">
          Tekniikka alkaa <span className="yellowText pulsingText">oikeasta tarpeesta</span>
        </h2>
        <p>
          Ymmärrän asiakkaan tarpeet, työnkulut ja liiketoiminnan tavoitteet. Sen pohjalta rakennan
          ratkaisuja, jotka toimivat teknisesti ja helpottavat oikeaa arkea.
        </p>
        <p>
          Tiedän myös, että hyvä ratkaisu syntyy siitä, että ymmärtää ensin, miksi sitä tarvitaan.
        </p>
      </>,
      <>
        <p className="m-0 mb-[1.4em] text-[.75em] font-bold tracking-[.12em] text-primary">03 / MYYNTI JA VIESTINTÄ</p>
        <h2 className="m-0 mb-[.8em] text-[clamp(1.3em,3.6vw,1.7em)] leading-[1.2] font-bold text-text-primary font-serif text-balance">
          Osaan kuunnella — ja <span className="yellowText pulsingText">kertoa hyödyt.</span>
        </h2>
        <p>
          Myynti- ja asiakastyö on opettanut kysymään oikeat kysymykset, tunnistamaan tarpeet ja
          selittämään ratkaisut ymmärrettävästi.
        </p>
        <p>
          Yhdistän teknisen toteutuksen ja asiakkaan näkökulman — vahva pohja myös konsultointiin.
        </p>
      </>,
      <>
        <p className="m-0 mb-[1.4em] text-[.75em] font-bold tracking-[.12em] text-primary">04 / INTEGRAATIOT JA AI</p>
        <h2 className="m-0 mb-[.8em] text-[clamp(1.3em,3.6vw,1.7em)] leading-[1.2] font-bold text-text-primary font-serif text-balance">
          Yhdistän järjestelmät ja <span className="yellowText pulsingText">sujuvoitan työtä.</span>
        </h2>
        <p>
          Rakennan API-integraatioita ja automatisoin toistuvia prosesseja. Hyödynnän AI:ta, kun
          siitä on konkreettista apua datalle, työkaluille tai työnkuluille.
        </p>
        <br />
        <p>
          Tavoitteena ei ole AI-hype — vaan ylläpidettävä ratkaisu, joka tehostaa arkea.
        </p>
      </>,
    ]
    : [
      <>
        <p className="m-0 mb-[1.4em] text-[.75em] font-bold tracking-[.12em] text-primary">01 / FULL STACK</p>
        <h2 className="m-0 mb-[.8em] text-[clamp(1.3em,3.6vw,1.7em)] leading-[1.2] font-bold text-text-primary font-serif text-balance">
          From the interface to <span className="yellowText pulsingText">the backend</span>
        </h2>
        <p>
          I build complete application solutions: user interfaces, APIs, backend services, and data
          workflows.
        </p>
        <p>
          My goal is to constantly deepen my skillset and toolkit. I love a good challenge, which also enables me to learn incredibly fast.
        </p>
      </>,
      <>
        <p className="m-0 mb-[1.4em] text-[.75em] font-bold tracking-[.12em] text-primary">02 / BUSINESS UNDERSTANDING</p>
        <h2 className="m-0 mb-[.8em] text-[clamp(1.3em,3.6vw,1.7em)] leading-[1.2] font-bold text-text-primary font-serif text-balance">
          Good software starts with <span className="yellowText pulsingText">a real need</span>
        </h2>
        <p>
          I understand customer needs, day-to-day workflows, and business goals. That helps me
          build solutions that work technically and make a real difference.
        </p>
        <p>
          Before choosing how to build, I want to understand why the solution is needed.
        </p>
      </>,
      <>
        <p className="m-0 mb-[1.4em] text-[.75em] font-bold tracking-[.12em] text-primary">03 / SALES & COMMUNICATION</p>
        <h2 className="m-0 mb-[.8em] text-[clamp(1.3em,3.6vw,1.7em)] leading-[1.2] font-bold text-text-primary font-serif text-balance">
          I listen first — then <span className="yellowText pulsingText">make the value clear.</span>
        </h2>
        <p>
          My sales and customer-facing experience has taught me to ask good questions, spot needs,
          and explain solutions in plain language.
        </p>
        <p>
          I connect the technical work to the customer’s perspective — a strong fit for consulting,
          too.
        </p>
      </>,
      <>
        <p className="m-0 mb-[1.4em] text-[.75em] font-bold tracking-[.12em] text-primary">04 / INTEGRATIONS & AI</p>
        <h2 className="m-0 mb-[.8em] text-[clamp(1.3em,3.6vw,1.7em)] leading-[1.2] font-bold text-text-primary font-serif text-balance">
          I connect systems and <span className="yellowText pulsingText">make work flow.</span>
        </h2>
        <p>
          I build API integrations and automate repetitive workflows. I integrate AI where it makes a
          practical difference to data, tools, or the way people work.
        </p>
        <br />
        <p>
          The goal isn’t AI hype — it’s a maintainable solution that makes workflows more efficient.
        </p>
      </>,
    ];

  return (
    <>
      <h1 className="sectionTitle" id="aboutPageTitle" tabIndex={-1}>
        {isFinnish ? "Profiili" : "Profile"}
      </h1>
      <section
        className="mt-12 box-border flex w-[min(1100px,calc(100vw-2rem))] max-w-full cursor-default items-center gap-[clamp(1.25rem,3vw,2rem)] rounded-2xl border border-white/10 bg-surface p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_24px_60px_-36px_rgba(0,0,0,.85)] transition-[border-color,box-shadow] duration-200 hover:border-primary/40 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_28px_70px_-30px_rgba(255,215,0,0.14)] max-[520px]:flex-col max-[520px]:text-center sm:p-8 md:mt-16"
        aria-label={isFinnish ? "Esittely" : "Introduction"}
      >
        <div className="relative box-border h-[clamp(9rem,22vw,12rem)] w-[clamp(9rem,22vw,12rem)] shrink-0 basis-[clamp(9rem,22vw,12rem)] overflow-hidden rounded-full border-2 border-primary/55 shadow-[0_0_24px_rgba(255,215,0,.12)] max-[520px]:h-36 max-[520px]:w-36 max-[520px]:basis-36">
          <img
            className="absolute inset-0 size-full object-cover object-[center_32%]"
            src="/assets/images/profilephoto-fullsize-png.png"
            alt="Juho M. Hiltunen"
            width="320"
            height="320"
            loading="eager"
            decoding="async"
          />
        </div>
        <div className="min-w-0">
          <h2 className="mb-[.45rem] mt-0 font-display text-[clamp(1.75rem,3.2vw,2.4rem)] leading-[1.1] font-extrabold tracking-[-.03em] text-text-primary">Juho Hiltunen</h2>
          <p className="m-0 text-[.65em] font-medium tracking-[.12em] text-primary">FULL-STACK SOFTWARE ENGINEER</p>
          <blockquote className="mb-0 ml-0 mr-0 mt-4 border-l-2 border-primary/45 pl-4 text-left text-[.86em] leading-[1.55] text-text-muted italic [&>footer]:mt-[.8em] [&>footer]:text-right [&>footer]:text-[.8em] [&>footer]:font-normal [&>footer]:text-primary [&>footer]:font-code [&>p]:mb-[.7em] [&>p:last-of-type]:mb-0">
            {isFinnish ? (
              <>
                <p>
                  Olen AI-natiivi full stack -kehittäjä ja rakennan ohjelmistoja, automaatioita, integraatioita
                  ja sovelluksia.
                </p>
                <p>
                  Periksiantamaton asenteeni, nopea oppimis- ja sopeutumiskykyni sekä vahva
                  sotilas- ja myyntitaustani tekevät minusta monipuolisen, potentiaalisen ja toimeen tarttuvan
                  tekijän teknologia-alalle.
                </p>
                <p>
                  Tuon mukanani korkeat laatustandardit, vahvan työmoraalin ja vuorovaikutustaidot,
                  joilla ideat muuttuvat tuloksiksi.
                </p>
                <p>Tervetuloa portfoliooni!</p>
              </>
            ) : (
              <>
                <p>
                  I'm an AI-native full-stack developer building software, automations, integrations, and apps.
                </p>
                <p>
                  My never-quit mindset, ability to learn and adapt fast, and strong background in military and
                  sales make me a versatile, high-potential, and action-oriented contributor in tech.
                </p>
                <p>
                  I bring high standards, a strong work ethic, and the people skills to turn ideas
                  into results.
                </p>
                <p>Welcome to my portfolio!</p>
              </>
            )}
            <footer>— J. H.</footer>
          </blockquote>
        </div>
      </section>
      <section
        className="mt-8 grid w-[min(1100px,calc(100vw-2rem))] grid-cols-1 gap-6 md:mt-12 md:grid-cols-12"
        aria-label={isFinnish ? "Minusta kertovat kortit" : "About me cards"}
      >
        {aboutCards.map((card, index) => (
          <article
            className={`relative isolate cursor-default overflow-hidden rounded-2xl border border-white/10 bg-surface p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] transition-[border-color,box-shadow] duration-200 before:pointer-events-none before:absolute before:-right-20 before:-top-20 before:size-48 before:-z-1 before:rounded-full before:bg-primary/5 before:blur-3xl hover:border-primary/40 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_28px_70px_-30px_rgba(255,215,0,0.14)] sm:p-8 ${["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"][index]} [&>h2]:m-0 [&>h2]:mb-5 [&>h2]:font-display [&>h2]:text-[clamp(1.45rem,2.6vw,2rem)] [&>h2]:leading-[1.1] [&>h2]:font-extrabold [&>h2]:tracking-[-.03em] [&>p]:leading-[1.7] [&>p:not(:first-child)]:text-text-muted`}
            key={index}
          >
            {card}
          </article>
        ))}
      </section>
      <section className="mt-16 w-[min(1100px,calc(100vw-2rem))] py-[1.2em] text-[clamp(.9rem,1.3vw,1.05rem)] md:mt-20" aria-labelledby="techStackTitle">
        <h2 className="mb-[.45rem] font-display text-[clamp(1.75rem,3vw,2.35rem)] leading-[1.1] font-extrabold tracking-[-.03em] text-text-primary" id="techStackTitle">Tech Stack</h2>
        <p className="mb-6 mt-0 max-w-2xl text-[.95em] leading-normal text-text-muted">
          {isFinnish
            ? "Käytännön työkaluni web-kehitykseen, integraatioihin, automaatioon ja AI-ratkaisuihin."
            : "My hands-on toolkit for web development, integrations, automation, and applied AI."}
        </p>
        <h3 className="mb-4 mt-0 text-[1em] font-semibold text-text-primary">
          {isFinnish ? "Nykyinen stack" : "Current stack"}
        </h3>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-5">
          {(Object.keys(techStackCategoryLabels) as TechStackCategory[]).map((category) => (
            <section className="cursor-default rounded-2xl border border-white/10 bg-surface p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] transition-[border-color,box-shadow] duration-200 hover:border-primary/40 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_28px_70px_-30px_rgba(255,215,0,0.14)] [&>h4]:mb-4 [&>h4]:mt-0 [&>h4]:font-code [&>h4]:text-[.72rem] [&>h4]:font-semibold [&>h4]:tracking-[.08em] [&>h4]:text-text-muted [&>h4]:uppercase" key={category}>
              <h4>{isFinnish ? techStackCategoryLabels[category].fi : techStackCategoryLabels[category].en}</h4>
              <ul
                className="m-0 flex list-none flex-wrap gap-2 p-0"
                aria-label={
                  isFinnish
                    ? `${techStackCategoryLabels[category].fi}-teknologiat`
                    : `${techStackCategoryLabels[category].en} technologies`
                }
              >
                {techStackCategories[category].map((technology) => (
                  <li key={technology}>
                    <TechBadge technology={technology} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
      <a
        className="my-16 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-primary bg-primary px-6 py-3 font-bold text-[#211c0d] no-underline shadow-[0_10px_30px_-16px_rgba(255,215,0,.8)] transition-[background-color,box-shadow,transform] duration-200 hover:bg-[#ffe34d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none md:my-20 min-[801px]:hover:-translate-y-0.5"
        href="/assets/cv-juho-hiltunen.pdf"
        download="Juho-Hiltunen-CV.pdf"
      >
        <span className="material-symbols-outlined font-['Material_Symbols_Outlined'] text-[1.2em] font-features-['liga'] [-webkit-font-feature-settings:'liga']" aria-hidden="true">
          download
        </span>
        {isFinnish ? "Lataa CV" : "Download CV"}
      </a>
    </>
  );
}

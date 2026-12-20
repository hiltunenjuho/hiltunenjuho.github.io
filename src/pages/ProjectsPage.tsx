import type { ReactNode } from "react";
import { TechBadge } from "../components/TechBadge";
import type { Technology } from "../components/TechBadge";
import { useSitePreferences } from "../sitePreferences";

interface ProjectLink {
  label: string;
  href: string;
  icon: string;
}

type TechnologyCategory = "frontend" | "backend" | "other";

type ProjectTechnologies = Record<TechnologyCategory, Technology[]>;

interface ProjectCardProps {
  title: string;
  eyebrow: string;
  description: string;
  technologies: ProjectTechnologies;
  href: string;
  preview: ReactNode;
  links: ProjectLink[];
}

const technologyCategoryLabels: Record<TechnologyCategory, { fi: string; en: string }> = {
  frontend: { fi: "Frontend", en: "Frontend" },
  backend: { fi: "Backend", en: "Backend" },
  other: { fi: "Muut", en: "Other" },
};

function ProjectCard({
  title,
  eyebrow,
  description,
  technologies,
  href,
  preview,
  links,
}: ProjectCardProps) {
  const { locale } = useSitePreferences();
  const isFinnish = locale === "fi";
  return (
    <article className="group relative isolate flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#16181d] text-[1rem] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_24px_60px_-36px_rgba(0,0,0,.85)] transition-[border-color,transform,box-shadow] duration-200 hover:border-primary/35 min-[801px]:hover:-translate-y-0.5">
      <a
        className="absolute inset-0 z-1 rounded-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isFinnish ? `Avaa ${title}` : `Open ${title}`}
      />
      <div className="flex h-7 items-center gap-1.5 border-b border-white/8 bg-[#111317] px-3" aria-hidden="true">
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/15" />
      </div>
      {preview}
      <div className="flex flex-1 flex-col px-[1.15rem] pb-5 pt-[1.1rem]">
        <h2 className="m-0 mb-[.45rem] font-display text-xl font-extrabold leading-[1.2] tracking-[-.025em] text-text-primary text-balance">
          {title}
        </h2>
        <p className="m-0 text-[.68rem] tracking-[.12em] text-primary font-code">{eyebrow}</p>
        <p className="mt-[.55rem] mb-4 min-h-[3.2em] text-[.95rem] leading-normal text-text-muted">
          {description}
        </p>
        <div className="relative z-2 mb-4 grid gap-[.65rem]">
          {(Object.keys(technologyCategoryLabels) as TechnologyCategory[])
            .filter((category) => technologies[category].length > 0)
            .map((category) => (
              <div key={category}>
                <h3 className="m-0 mb-[.35rem] text-[.68rem] font-semibold tracking-[.08em] text-text-muted uppercase font-code">
                  {isFinnish
                    ? technologyCategoryLabels[category].fi
                    : technologyCategoryLabels[category].en}
                </h3>
                <ul
                  className="m-0 flex list-none flex-wrap gap-1.5 p-0"
                  aria-label={
                    isFinnish
                      ? `${technologyCategoryLabels[category].fi}-teknologiat`
                      : `${technologyCategoryLabels[category].en} technologies`
                  }
                >
                  {technologies[category].map((technology) => (
                    <li key={technology}>
                      <TechBadge technology={technology} compact />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
        </div>
        <div className="relative z-2 mt-auto flex flex-wrap gap-[.6rem]">
          {links.map(({ label, href, icon }, index) => (
            <a
              className={`inline-flex items-center gap-[.35rem] rounded-lg border px-3 py-2 text-[.78rem] leading-[1.2] font-bold no-underline transition-[background-color,border-color,color,transform] duration-180 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary min-[801px]:hover:-translate-y-px ${index === 0 ? "border-primary bg-primary text-[#211C0D] hover:bg-[#ffe34d]" : "border-white/12 bg-white/5 text-text-primary hover:border-primary/40 hover:text-primary"}`}
              href={href}
              key={label}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="material-symbols-outlined text-[1.15em]" aria-hidden="true">
                {icon}
              </span>
              {label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export function ProjectsPage() {
  const { locale } = useSitePreferences();
  const isFinnish = locale === "fi";
  const projectSlides = isFinnish
    ? [
      <>
        <p className="m-0 mb-[1.4em] text-[.75em] font-bold tracking-[.12em] text-primary text-shadow-none">
          01 / PROJEKTEJA
        </p>
        <h2 className="m-0 mb-[.8em] text-[clamp(1.3em,3.6vw,1.7em)] leading-[1.2] font-bold text-text-primary font-serif text-balance">
          Täältä löydät <span className="yellowText pulsingText">live demot</span>
        </h2>
        <p>
          Portfolion paras ja odotetuin osa! Turhat puheet sikseen.
        </p>
        <p>
          Kokeile demoja, kurkista koodiin ja näe, mitä olen rakentanut. Mukana on valmiita
          sovelluksia ja uusia kokeiluja.
        </p>
      </>,
      <>
        <p className="m-0 mb-[1.4em] text-[.75em] font-bold tracking-[.12em] text-primary text-shadow-none">
          02 / LISÄÄ ON TULOSSA
        </p>
        <h2 className="m-0 mb-[.8em] text-[clamp(1.3em,3.6vw,1.7em)] leading-[1.2] font-bold text-text-primary font-serif text-balance">
          Lisää projekteja <span className="yellowText pulsingText">tulossa pian!</span>
        </h2>
        <p>
          Rakennan jatkuvasti lisää, ideoita on valtava määrä! Julkaisen mielenkiintoisia projekteja
          pian, joten pysythän kuulolla!
        </p>
        <p>
          Uusin julkaistu projekti on Shifty. Kokeile AI-avusteista vuorosuunnittelua myös
          työntekijäroolissa.
        </p>
      </>,
    ]
    : [
      <>
        <p className="m-0 mb-[1.4em] text-[.75em] font-bold tracking-[.12em] text-primary text-shadow-none">
          01 / PROJECTS
        </p>
        <h2 className="m-0 mb-[.8em] text-[clamp(1.3em,3.6vw,1.7em)] leading-[1.2] font-bold text-text-primary font-serif text-balance">
          The corner of <span className="yellowText pulsingText">live demos</span>
        </h2>
        <p>
          The best part of a portfolio: less talk, more action.
        </p>
        <p>
          Try the demos, take a look at the code, and see what I've built. Both ready apps and
          new experiments are included.
        </p>
      </>,
      <>
        <p className="m-0 mb-[1.4em] text-[.75em] font-bold tracking-[.12em] text-primary text-shadow-none">
          02 / MORE ON THE WAY
        </p>
        <h2 className="m-0 mb-[.8em] text-[clamp(1.3em,3.6vw,1.7em)] leading-[1.2] font-bold text-text-primary font-serif text-balance">
          More projects <span className="yellowText pulsingText">coming soon!</span>
        </h2>
        <p>
          I'm constantly building more, there are so many ideas! I will release interesting
          projects soon, so stay tuned!
        </p>
        <p>
          My latest release is Shifty — try the AI-assisted planning flow from both demo roles.
        </p>
      </>,
    ];

  return (
    <>
      <h1 className="sectionTitle" id="projectsPageTitle" tabIndex={-1}>
        {isFinnish ? "Projektit" : "Projects"}
      </h1>
      <section className="mt-8 grid w-[min(1100px,calc(100vw-2rem))] gap-8 lg:grid-cols-[minmax(0,1.65fr)_minmax(18rem,1fr)] lg:items-end" aria-label={isFinnish ? "Projektien esittely" : "Projects introduction"}>
        <div className="[&>h2]:m-0 [&>h2]:mb-5 [&>h2]:font-display [&>h2]:text-[clamp(2.6rem,6.5vw,5.4rem)] [&>h2]:leading-[.98] [&>h2]:font-extrabold [&>h2]:tracking-[-.04em] [&>p]:max-w-3xl [&>p]:text-[clamp(1rem,1.6vw,1.2rem)] [&>p]:leading-[1.7] [&>p:not(:first-child)]:text-text-muted">
          {projectSlides[0]}
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#16181d] p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] [&>h2]:m-0 [&>h2]:mb-5 [&>h2]:rounded-full [&>h2]:border [&>h2]:border-primary/25 [&>h2]:bg-primary/10 [&>h2]:px-4 [&>h2]:py-2 [&>h2]:text-center [&>h2]:font-display [&>h2]:text-sm [&>h2]:font-bold [&>h2]:tracking-normal [&>p:not(:first-child)]:text-sm [&>p:not(:first-child)]:leading-[1.7] [&>p:not(:first-child)]:text-text-muted">
          {projectSlides[1]}
        </div>
      </section>
      <section
        className="mt-10 grid w-[min(1100px,calc(100vw-2rem))] grid-cols-1 gap-5 min-[801px]:grid-cols-[repeat(auto-fit,minmax(260px,1fr))]"
        aria-label={isFinnish ? "Projektit ja demot" : "Projects and demos"}
      >
        <ProjectCard
          title="Shifty"
          eyebrow="FULL-STACK SHIFT PLANNING DEMO"
          description={
            isFinnish
              ? "Suunnittele vuoroja, käsittele työntekijöiden pyyntöjä ja työaikaa sekä tarkastele AI-ehdotuksia selkeällä hyväksyntätyönkululla. Tilannekuva kokoaa kuormituksen ja oivallukset yhteen."
              : "Plan shifts, manage employee requests and time, and review AI suggestions through a clear validation and approval workflow. Insights bring workload and planning signals together."
          }
          technologies={{
            frontend: ["React", "TypeScript", "Vite", "Tailwind CSS", "PWA"],
            backend: [".NET", "ASP.NET Core", "C#", "JWT", "Groq", "REST APIs"],
            other: ["Entity Framework Core", "PostgreSQL", "Neon", "Playwright", "Docker", "Render"],
          }}
          href="https://shifty-demo.onrender.com/"
          preview={
            <div className="relative isolate flex aspect-16/10 items-end overflow-hidden bg-[radial-gradient(ellipse_at_70%_20%,rgba(176,38,255,.36),transparent_55%),linear-gradient(135deg,#1f1f1f,#101010)]" aria-hidden="true">
              <img
                className="absolute inset-0 z-[-1] size-full object-cover object-top transition-transform duration-250 min-[801px]:group-hover:scale-[1.02]"
                src="/assets/images/shifty-demo.png"
                alt=""
              />
            </div>
          }
          links={[
            {
              label: "Live demo",
              href: "https://shifty-demo.onrender.com/",
              icon: "open_in_new",
            },
            {
              label: "GitHub",
              href: "https://github.com/hiltunenjuho/shifty-demo",
              icon: "code",
            },
          ]}
        />
        <ProjectCard
          title="knowdium!"
          eyebrow={isFinnish ? "VERKKOTRIVIAPELI" : "WEB TRIVIA GAME"}
          description={
            isFinnish
              ? "Luo omat tietovisakierroksesi ja pelaa Classic-, Blitz- tai Survival-tilassa."
              : "Create your own trivia rounds and play in Classic, Blitz, or Survival mode."
          }
          technologies={{
            frontend: ["React", "TypeScript", "Vite", "Transformers.js", "Web Workers"],
            backend: ["REST APIs"],
            other: [],
          }}
          href="https://hiltunenjuho.github.io/knowdium/"
          preview={
            <div className="relative isolate flex aspect-16/10 items-end overflow-hidden bg-[radial-gradient(ellipse_at_70%_20%,rgba(176,38,255,.36),transparent_55%),linear-gradient(135deg,#1f1f1f,#101010)]" aria-hidden="true">
              <img
                className="absolute inset-0 z-[-1] size-full object-cover object-top transition-transform duration-250 min-[801px]:group-hover:scale-[1.02]"
                src="/assets/images/knowdium-home.png"
                alt=""
              />
            </div>
          }
          links={[
            {
              label: "Live demo",
              href: "https://hiltunenjuho.github.io/knowdium/",
              icon: "open_in_new",
            },
            {
              label: "GitHub",
              href: "https://github.com/hiltunenjuho/knowdium",
              icon: "code",
            },
          ]}
        />
        <ProjectCard
          title="Pharmacy Finder"
          eyebrow={"WEB APP & iOS APP (SWIFTUI)"}
          description={
            isFinnish
              ? "Löydä lähimmät apteekit, tarkista aukioloajat ja avaa reitti suoraan tuloksista."
              : "Find nearest pharmacies, check opening hours, and get directions straight from the results."
          }
          technologies={{
            frontend: ["React", "TypeScript", "Vite"],
            backend: ["Cloudflare Workers"],
            other: ["Swift", "SwiftUI", "Core Location", "Google Places API", "GitHub Actions"],
          }}
          href="https://hiltunenjuho.github.io/nearest-pharmacy-web/"
          preview={
            <div className="relative isolate flex aspect-16/10 items-end overflow-hidden bg-[radial-gradient(ellipse_at_70%_20%,rgba(176,38,255,.36),transparent_55%),linear-gradient(135deg,#1f1f1f,#101010)] after:absolute after:inset-0 after:z-1 after:bg-white/78 after:content-[''] after:[clip-path:polygon(51.8%_0,52.2%_0,36.2%_100%,35.8%_100%)] after:filter-[drop-shadow(0_0_6px_rgba(0,0,0,.7))]" aria-hidden="true">
              <img
                className="absolute inset-0 z-[-1] size-full object-cover object-top transition-transform duration-250 [clip-path:inset(0)] min-[801px]:group-hover:scale-[1.02]"
                src="/assets/images/pharmacy-finder-dark.png"
                alt=""
              />
              <img
                className="absolute inset-0 z-[-1] size-full object-cover object-top transition-transform duration-250 [clip-path:polygon(52%_0,100%_0,100%_100%,36%_100%)] min-[801px]:group-hover:scale-[1.02]"
                src="/assets/images/pharmacy-finder-light.png"
                alt=""
              />
              <span className="z-2 m-4 mt-0 text-[clamp(1.4rem,2.1vw,2rem)] leading-[1.1] font-bold tracking-tight text-white font-clarity [text-shadow:0_2px_18px_rgba(0,0,0,.9)]">
                Pharmacy Finder
              </span>
            </div>
          }
          links={[
            {
              label: "Live demo",
              href: "https://hiltunenjuho.github.io/nearest-pharmacy-web/",
              icon: "open_in_new",
            },
            {
              label: "GitHub",
              href: "https://github.com/hiltunenjuho/nearest-pharmacy-web",
              icon: "code",
            },
            {
              label: "iOS source",
              href: "https://github.com/hiltunenjuho/nearest-pharmacy-ios",
              icon: "code",
            },
          ]}
        />
        <ProjectCard
          title="Monitor Color Calibration Tool"
          eyebrow={isFinnish ? "NÄYTÖN VÄRIKALIBROINTITYÖKALU" : "DISPLAY COLOR CALIBRATOR"}
          description={
            isFinnish
              ? "Kalibroi Windows-näytön värit ja Intel Graphics Command Center -säätimet älypuhelimen kameralla. Yhdistä puhelin langattomasti QR-koodilla ja WebRTC:llä ilman erillistä sovellusta."
              : "Calibrate Windows display colors and Intel Graphics Command Center sliders using a smartphone camera. Pair a phone wirelessly via QR code and WebRTC with no app install required."
          }
          technologies={{
            frontend: ["React", "TypeScript", "Vite", "Tailwind CSS", "WebRTC", "Canvas API"],
            backend: [],
            other: ["Vitest", "GitHub Actions", "GitHub Pages"],
          }}
          href="https://hiltunenjuho.github.io/monitor-cc-tool/"
          preview={
            <div className="relative isolate flex aspect-16/10 items-end overflow-hidden bg-[radial-gradient(ellipse_at_70%_20%,rgba(176,38,255,.36),transparent_55%),linear-gradient(135deg,#1f1f1f,#101010)]" aria-hidden="true">
              <img
                className="absolute inset-0 z-[-1] size-full object-cover object-top transition-transform duration-250 min-[801px]:group-hover:scale-[1.02]"
                src="/assets/images/monitor-cc-tool.png"
                alt=""
              />
            </div>
          }
          links={[
            {
              label: "Live demo",
              href: "https://hiltunenjuho.github.io/monitor-cc-tool/",
              icon: "open_in_new",
            },
            {
              label: "GitHub",
              href: "https://github.com/hiltunenjuho/monitor-cc-tool",
              icon: "code",
            },
          ]}
        />
        <ProjectCard
          title="Juho Hiltunen"
          eyebrow={isFinnish ? "PORTFOLIOSIVUSTO" : "PORTFOLIO WEBSITE"}
          description={
            isFinnish
              ? "Tämä sivusto esittelee projektini, osaamiseni ja tavat ottaa yhteyttä."
              : "A quick look at my projects, what I do, and how to get in touch."
          }
          technologies={{
            frontend: ["React", "TypeScript", "Vite", "HTML", "CSS"],
            backend: [],
            other: ["GitHub Pages"],
          }}
          href="https://hiltunenjuho.github.io/"
          preview={
            <div className="relative isolate flex aspect-16/10 items-end overflow-hidden bg-[radial-gradient(ellipse_at_70%_20%,rgba(176,38,255,.36),transparent_55%),linear-gradient(135deg,#1f1f1f,#101010)]" aria-hidden="true">
              <img
                className="absolute inset-0 z-[-1] size-full object-cover object-top transition-transform duration-250 min-[801px]:group-hover:scale-[1.02]"
                src="/assets/images/portfolio-preview.png"
                alt=""
              />
              <span className="m-4 mt-0 text-[clamp(1.4rem,2.1vw,2rem)] leading-[1.1] font-semibold text-white font-serif [text-shadow:0_2px_18px_rgba(0,0,0,.9)]">
                Juho Hiltunen
              </span>
            </div>
          }
          links={[
            {
              label: isFinnish ? "Avaa sivusto" : "Visit site",
              href: "https://hiltunenjuho.github.io/",
              icon: "open_in_new",
            },
            {
              label: "GitHub",
              href: "https://github.com/hiltunenjuho/hiltunenjuho.github.io",
              icon: "code",
            },
          ]}
        />
      </section>
    </>
  );
}

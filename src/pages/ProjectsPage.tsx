import { Children, cloneElement, isValidElement, useEffect, useRef } from "react";
import type { PointerEvent as ReactPointerEvent, ReactElement, ReactNode } from "react";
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
  isDuplicate?: boolean;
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
  isDuplicate = false,
}: ProjectCardProps) {
  const { locale } = useSitePreferences();
  const isFinnish = locale === "fi";
  return (
    <article className="group relative isolate flex w-[min(245px,66vw)] shrink-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface text-[1rem] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_24px_60px_-36px_rgba(0,0,0,.85)] transition-[border-color,transform,box-shadow] duration-200 hover:border-primary/40 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_28px_70px_-30px_rgba(255,215,0,0.14)] sm:w-85 min-[801px]:hover:-translate-y-1">
      <a
        className="absolute inset-0 z-1 rounded-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={isDuplicate ? -1 : undefined}
        aria-label={isFinnish ? `Avaa ${title}` : `Open ${title}`}
      />
      <div className="flex h-4 sm:h-6 items-center gap-1 sm:gap-1.5 border-b border-white/8 bg-[#121212] px-3" aria-hidden="true">
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/15" />
      </div>
      {preview}
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <h2 className="m-0 mb-[.45rem] font-display text-base font-extrabold leading-[1.2] tracking-tight text-text-primary text-balance sm:text-xl">
          {title}
        </h2>
        <p className="m-0 text-[.68rem] tracking-[.12em] text-primary font-code">{eyebrow}</p>
        <p
          className="mt-[.55rem] mb-3 line-clamp-2 text-xs leading-normal text-text-muted sm:line-clamp-3 sm:text-[.95rem]"
          title={description}
        >
          {description}
        </p>
        <div className="relative z-2 mb-2.5 grid gap-1.5 sm:mb-3 sm:gap-2">
          {(Object.keys(technologyCategoryLabels) as TechnologyCategory[])
            .filter((category) => technologies[category].length > 0)
            .map((category) => (
              <div key={category}>
                <h3 className="m-0 mb-[.2rem] text-[.58rem] sm:mb-[.35rem] sm:text-[.68rem] font-semibold tracking-[.08em] text-text-muted uppercase font-code">
                  {isFinnish
                    ? technologyCategoryLabels[category].fi
                    : technologyCategoryLabels[category].en}
                </h3>
                <ul
                  className="m-0 flex list-none flex-wrap gap-x-1 gap-y-0.5 p-0 leading-none sm:gap-1.5 sm:leading-normal"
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
        <div className="relative z-2 mt-auto flex flex-nowrap items-center gap-1.5 whitespace-nowrap sm:gap-[.6rem]">
          {links.length === 3 ? (
            <>
              <a
                className="inline-flex items-center gap-[.35rem] rounded-lg border border-primary bg-primary px-2 py-1.5 text-[11px] leading-[1.2] font-bold text-[#211C0D] no-underline transition-[background-color,border-color,color,transform] duration-180 hover:bg-[#ffe34d] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary sm:px-3 sm:py-2 sm:text-[.78rem] min-[801px]:hover:-translate-y-px"
                href={links[0].href}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={isDuplicate ? -1 : undefined}
              >
                <span className="material-symbols-outlined text-[1.15em]" aria-hidden="true">
                  {links[0].icon}
                </span>
                {links[0].label}
              </a>
              <div
                className="inline-flex overflow-hidden rounded-lg border border-white/12 bg-white/5 text-xs leading-[1.2] font-bold transition-[border-color,transform] duration-180 hover:border-primary/40 sm:text-[.78rem] min-[801px]:hover:-translate-y-px"
                role="group"
                aria-label="GitHub repositories"
              >
                <a
                  className="inline-flex items-center gap-0.5 px-1.5 py-1.5 text-[11px] sm:gap-[.3rem] text-text-primary no-underline transition-colors duration-180 hover:bg-white/6 hover:text-primary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary sm:px-2.5 sm:py-2"
                  href={links[1].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={isDuplicate ? -1 : undefined}
                  aria-label="GitHub Web repository"
                >
                  <span className="material-symbols-outlined text-[1.15em]" aria-hidden="true">
                    code
                  </span>
                  <span>Web</span>
                </a>
                <span className="w-px self-stretch bg-white/12" aria-hidden="true" />
                <a
                  className="inline-flex items-center px-1.5 py-1.5 text-[11px] text-text-primary no-underline transition-colors duration-180 hover:bg-white/6 hover:text-primary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary sm:px-2.5 sm:py-2"
                  href={links[2].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={isDuplicate ? -1 : undefined}
                  aria-label="GitHub iOS repository"
                >
                  <span>iOS</span>
                </a>
              </div>
            </>
          ) : (
            links.map(({ label, href, icon }, index) => (
              <a
                className={`inline-flex items-center gap-[.35rem] rounded-lg border px-2 py-1.5 text-[11px] leading-[1.2] font-bold no-underline transition-[background-color,border-color,color,transform] duration-180 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary sm:px-3 sm:py-2 sm:text-[.78rem] min-[801px]:hover:-translate-y-px ${index === 0 ? "border-primary bg-primary text-[#211C0D] hover:bg-[#ffe34d]" : "border-white/12 bg-white/5 text-text-primary hover:border-primary/40 hover:text-primary"}`}
                href={href}
                key={label}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={isDuplicate ? -1 : undefined}
              >
                <span className="material-symbols-outlined text-[1.15em]" aria-hidden="true">
                  {icon}
                </span>
                {label}
              </a>
            ))
          )}
        </div>
      </div>
    </article>
  );
}

interface ProjectCarouselProps {
  children: ReactNode;
  isFinnish: boolean;
}

function ProjectCarousel({ children, isFinnish }: ProjectCarouselProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const scrollPosRef = useRef(0);
  const velocityRef = useRef(0);
  const hoveredRef = useRef(false);
  const focusWithinRef = useRef(false);
  const manuallyPausedRef = useRef(false);
  const manualPauseTimerRef = useRef<number | null>(null);
  const isAutoScrollingRef = useRef(false);
  const dragRef = useRef({ pointerId: -1, startX: 0, startScrollLeft: 0, moved: false });
  const cards = Children.toArray(children);

  const getSetWidth = () => (trackRef.current?.scrollWidth ?? 0) / 3;
  const syncScrollPosition = () => {
    const v = viewportRef.current, w = getSetWidth();
    if (!v || w <= 0) return;
    if (v.scrollLeft < w * 0.5) { v.scrollLeft += w; if (dragRef.current.pointerId !== -1) dragRef.current.startScrollLeft += w; }
    else if (v.scrollLeft >= w * 1.5) { v.scrollLeft -= w; if (dragRef.current.pointerId !== -1) dragRef.current.startScrollLeft -= w; }
  };
  const beginManualInteraction = () => {
    const viewport = viewportRef.current;
    if (viewport && scrollPosRef.current > 0) {
      viewport.scrollLeft += scrollPosRef.current;
      scrollPosRef.current = 0;
      if (trackRef.current) trackRef.current.style.transform = "";
    }
    syncScrollPosition();
    velocityRef.current = 0;
    manuallyPausedRef.current = true;
    if (manualPauseTimerRef.current !== null) {
      window.clearTimeout(manualPauseTimerRef.current);
    }
    manualPauseTimerRef.current = window.setTimeout(() => {
      manuallyPausedRef.current = false;
      manualPauseTimerRef.current = null;
    }, 1500);
  };

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }

    
    const w0 = getSetWidth(); if (w0 > 0 && viewport.scrollLeft < w0 * 0.5) viewport.scrollLeft = w0;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrame = 0;
    let previousTime = 0;

    const glide = (time: number) => {
      const frameScale = previousTime === 0 ? 1 : Math.min(2, (time - previousTime) / (1000 / 60));
      previousTime = time;

      const isPaused =
        motionPreference.matches ||
        hoveredRef.current ||
        focusWithinRef.current ||
        manuallyPausedRef.current ||
        dragRef.current.pointerId !== -1;
      if (isPaused) {
        velocityRef.current = 0;
      } else {
        velocityRef.current += (1.5 - velocityRef.current) * 0.05;
      }

      if (Math.abs(velocityRef.current) > 0.001) {
        scrollPosRef.current += velocityRef.current * frameScale;
        const setWidth = getSetWidth();
        if (setWidth > 0 && scrollPosRef.current >= setWidth) scrollPosRef.current -= setWidth;
        if (trackRef.current) trackRef.current.style.transform = `translate3d(-${scrollPosRef.current}px, 0, 0)`;
      }
      animationFrame = window.requestAnimationFrame(glide);
    };
    animationFrame = window.requestAnimationFrame(glide);
    return () => {
      window.cancelAnimationFrame(animationFrame);
      if (manualPauseTimerRef.current !== null) window.clearTimeout(manualPauseTimerRef.current);
    };
  }, []);

  function scrollCarousel(direction: -1 | 1) {
    const viewport = viewportRef.current;
    if (!viewport) return;
    beginManualInteraction();
    syncScrollPosition();
    const firstCard = viewport.querySelector<HTMLElement>("article");
    const distance = (firstCard?.offsetWidth ?? 340) + 28;
    viewport.scrollBy({ left: direction * distance, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") {
      return;
    }
    beginManualInteraction();
    if (event.button !== 0) {
      return;
    }

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: event.currentTarget.scrollLeft,
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (drag.pointerId !== event.pointerId) {
      return;
    }

    const movement = event.clientX - drag.startX;
    drag.moved ||= Math.abs(movement) > 3;
    event.currentTarget.scrollLeft = drag.startScrollLeft - movement;
    syncScrollPosition();
  }

  function finishPointerDrag(event: ReactPointerEvent<HTMLDivElement>) {
    if (dragRef.current.pointerId !== event.pointerId) {
      return;
    }
    event.currentTarget.releasePointerCapture(event.pointerId);
    dragRef.current.pointerId = -1;
    window.setTimeout(() => {
      dragRef.current.moved = false;
    }, 0);
  }

  return (
    <section
      className="relative mt-16 w-screen max-w-none self-center md:mt-20"
      aria-label="Projects carousel"
      onFocus={() => {
        velocityRef.current = 0;
        focusWithinRef.current = true;
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          focusWithinRef.current = false;
        }
      }}
    >
      <div className="mx-auto mb-4 flex w-[min(1100px,calc(100vw-2rem))] items-center justify-between gap-4">
        <p className="m-0 font-code text-xs font-semibold tracking-[.14em] text-primary uppercase">{isFinnish ? "Valitut projektit:" : "Selected projects:"}</p>
        <div className="flex gap-2">
          <button
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-white/10 bg-surface-raised text-text-primary transition-[border-color,color,background-color] hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            type="button"
            aria-label="Previous projects"
            onClick={() => scrollCarousel(-1)}
          >
            <span className="material-symbols-outlined" aria-hidden="true">chevron_backward</span>
          </button>
          <button
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-white/10 bg-surface-raised text-text-primary transition-[border-color,color,background-color] hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            type="button"
            aria-label="Next projects"
            onClick={() => scrollCarousel(1)}
          >
            <span className="material-symbols-outlined" aria-hidden="true">chevron_forward</span>
          </button>
        </div>
      </div>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-linear-to-r from-background via-background/65 to-transparent backdrop-blur-[6px] mask-[linear-gradient(to_right,black_35%,transparent)] sm:w-28 md:w-44" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-linear-to-l from-background via-background/65 to-transparent backdrop-blur-[6px] mask-[linear-gradient(to_left,black_35%,transparent)] sm:w-28 md:w-44" aria-hidden="true" />
        <div
          className="cursor-grab touch-pan-x touch-pan-y overflow-x-auto pt-3 pb-12 scrollbar-none active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
          ref={viewportRef}
          onScroll={() => {
            if (!isAutoScrollingRef.current && dragRef.current.pointerId === -1) {
              beginManualInteraction();
            }
            if (manuallyPausedRef.current || dragRef.current.pointerId !== -1) {
              syncScrollPosition();
            }
          }}
          onMouseMove={(event) => {
            const blurWidth = window.innerWidth >= 768 ? 176 : window.innerWidth >= 640 ? 112 : 64;
            const isInsideActiveZone = event.clientX > blurWidth && event.clientX < window.innerWidth - blurWidth;
            if (isInsideActiveZone) {
              velocityRef.current = 0;
            }
            hoveredRef.current = isInsideActiveZone;
          }}
          onMouseLeave={() => {
            hoveredRef.current = false;
          }}
          onWheel={beginManualInteraction}
          onTouchMove={beginManualInteraction}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishPointerDrag}
          onPointerCancel={finishPointerDrag}
          onClickCapture={(event) => {
            if (dragRef.current.moved) {
              event.preventDefault();
              event.stopPropagation();
            }
          }}
        >
          <div ref={trackRef} className="flex w-max will-change-transform">
            {[0, 1, 2].map((setIndex) => (
              <div
                className="flex shrink-0 gap-4 pr-4 sm:gap-7 sm:pr-7"
                key={setIndex}
                aria-hidden={setIndex !== 1 ? true : undefined}
              >
                {cards.map((card, cardIndex) =>
                  isValidElement<ProjectCardProps>(card)
                    ? cloneElement(card as ReactElement<ProjectCardProps>, {
                      isDuplicate: setIndex !== 1,
                      key: cardIndex,
                    })
                    : card,
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProjectsPage() {
  const { locale } = useSitePreferences();
  const isFinnish = locale === "fi";
  const projectSlides = isFinnish
    ? [
      <>
        <h2 className="m-0 mb-[.8em] text-[clamp(1.3em,3.6vw,1.7em)] leading-[1.2] font-bold text-text-primary font-serif text-balance">
          Täältä löydät <span className="yellowText pulsingText">live demot</span>
        </h2>
        <p>
          Portfolion paras ja odotetuin osa — joten turhat puheet sikseen.
        </p>
        <p>
          Kokeile demoja, kurkista koodiin ja näe, mitä olen rakentanut. Mukana on valmiita
          sovelluksia ja uusia kokeiluja.
        </p>
      </>,
      <>
        <p className="m-0 mb-[1.4em] text-[.75em] font-bold tracking-[.12em] text-primary text-shadow-none">
          LISÄÄ ON TULOSSA
        </p>
        <h2 className="m-0 mb-[.8em] text-[clamp(1.3em,3.6vw,1.7em)] leading-[1.2] font-bold text-text-primary font-serif text-balance">
          Lisää projekteja <span className="yellowText pulsingText">tulossa pian!</span>
        </h2>
        <p>
          Rakennan jatkuvasti lisää, ideoita on valtava määrä! Julkaisen mielenkiintoisia projekteja
          pian, joten pysythän kuulolla.
        </p>
      </>,
    ]
    : [
      <>
        <h2 className="m-0 mb-[.8em] text-[clamp(1.3em,3.6vw,1.7em)] leading-[1.2] font-bold text-text-primary font-serif text-balance">
          The corner of <span className="yellowText pulsingText">live demos</span>
        </h2>
        <p>
          The best part of a portfolio — less talk, more action.
        </p>
        <p>
          Try the demos, take a look at the code, and see what I've built. Both ready apps and
          new experiments are included.
        </p>
      </>,
      <>
        <p className="m-0 mb-[1.4em] text-[.75em] font-bold tracking-[.12em] text-primary text-shadow-none">
          MORE ON THE WAY
        </p>
        <h2 className="m-0 mb-[.8em] text-[clamp(1.3em,3.6vw,1.7em)] leading-[1.2] font-bold text-text-primary font-serif text-balance">
          More projects <span className="yellowText pulsingText">coming soon!</span>
        </h2>
        <p>
          I'm constantly building more, there are so many ideas! I will release interesting
          projects soon, so stay tuned.
        </p>
      </>,
    ];

  return (
    <>
      <h1 className="sectionTitle" id="projectsPageTitle" tabIndex={-1}>
        {isFinnish ? "Projektit" : "Projects"}
      </h1>
      <section className="mt-12 grid w-[min(1100px,calc(100vw-2rem))] gap-10 md:mt-16 lg:grid-cols-[minmax(0,1.65fr)_minmax(18rem,1fr)] lg:items-end" aria-label={isFinnish ? "Projektien esittely" : "Projects introduction"}>
        <div className="[&>h2]:m-0 [&>h2]:mb-5 [&>h2]:font-display [&>h2]:text-[clamp(2.6rem,6.5vw,5.4rem)] [&>h2]:leading-[.98] [&>h2]:font-extrabold [&>h2]:tracking-[-.04em] [&>p]:max-w-3xl [&>p]:text-[clamp(1rem,1.6vw,1.2rem)] [&>p]:leading-[1.7] [&>p:not(:first-child)]:text-text-muted">
          {projectSlides[0]}
        </div>
        <div className="hidden lg:block cursor-default rounded-2xl border border-white/10 bg-surface p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] transition-[border-color,box-shadow] duration-200 hover:border-primary/40 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_28px_70px_-30px_rgba(255,215,0,0.14)] [&>h2]:m-0 [&>h2]:mb-5 [&>h2]:rounded-full [&>h2]:border [&>h2]:border-primary/25 [&>h2]:bg-primary/10 [&>h2]:px-4 [&>h2]:py-2 [&>h2]:text-center [&>h2]:font-display [&>h2]:text-sm [&>h2]:font-bold [&>h2]:tracking-normal [&>p:not(:first-child)]:text-sm [&>p:not(:first-child)]:leading-[1.7] [&>p:not(:first-child)]:text-text-muted">
          {projectSlides[1]}
        </div>
      </section>
      <ProjectCarousel isFinnish={isFinnish}>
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
            <div className="relative isolate flex aspect-[16/7] sm:aspect-video items-end overflow-hidden bg-[radial-gradient(ellipse_at_70%_20%,rgba(176,38,255,.36),transparent_55%),linear-gradient(135deg,#1f1f1f,#101010)]" aria-hidden="true">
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
            <div className="relative isolate flex aspect-[16/7] sm:aspect-video items-end overflow-hidden bg-[radial-gradient(ellipse_at_70%_20%,rgba(176,38,255,.36),transparent_55%),linear-gradient(135deg,#1f1f1f,#101010)]" aria-hidden="true">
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
            <div className="relative isolate flex aspect-[16/7] sm:aspect-video items-end overflow-hidden bg-[radial-gradient(ellipse_at_70%_20%,rgba(176,38,255,.36),transparent_55%),linear-gradient(135deg,#1f1f1f,#101010)] after:absolute after:inset-0 after:z-1 after:bg-white/78 after:content-[''] after:[clip-path:polygon(51.8%_0,52.2%_0,36.2%_100%,35.8%_100%)] after:filter-[drop-shadow(0_0_6px_rgba(0,0,0,.7))]" aria-hidden="true">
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
            <div className="relative isolate flex aspect-[16/7] sm:aspect-video items-end overflow-hidden bg-[radial-gradient(ellipse_at_70%_20%,rgba(176,38,255,.36),transparent_55%),linear-gradient(135deg,#1f1f1f,#101010)]" aria-hidden="true">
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
            <div className="relative isolate flex aspect-[16/7] sm:aspect-video items-end overflow-hidden bg-[radial-gradient(ellipse_at_70%_20%,rgba(176,38,255,.36),transparent_55%),linear-gradient(135deg,#1f1f1f,#101010)]" aria-hidden="true">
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
      </ProjectCarousel>
      <div className="mx-auto mt-10 w-[min(1100px,calc(100vw-2rem))] cursor-default rounded-2xl border border-white/10 bg-surface p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] transition-[border-color,box-shadow] duration-200 hover:border-primary/40 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_28px_70px_-30px_rgba(255,215,0,0.14)] [&>h2]:m-0 [&>h2]:mb-5 [&>h2]:rounded-full [&>h2]:border [&>h2]:border-primary/25 [&>h2]:bg-primary/10 [&>h2]:px-4 [&>h2]:py-2 [&>h2]:text-center [&>h2]:font-display [&>h2]:text-sm [&>h2]:font-bold [&>h2]:tracking-normal [&>p:not(:first-child)]:text-sm [&>p:not(:first-child)]:leading-[1.7] [&>p:not(:first-child)]:text-text-muted lg:hidden">
        {projectSlides[1]}
      </div>
    </>
  );
}

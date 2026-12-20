import { useEffect, useRef } from "react";
import { useSitePreferences } from "../sitePreferences";
import type { PageId } from "../types";

interface HomeHighlightsProps {
  onNavigate: (page: PageId) => void;
}

export function HomeHighlights({ onNavigate }: HomeHighlightsProps) {
  const { locale } = useSitePreferences();
  const isFinnish = locale === "fi";
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) {
      return;
    }

    const items = section.querySelectorAll<HTMLElement>(".homeHighlightItem");
    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-in-view"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }
          const item = entry.target as HTMLElement;
          item.classList.add("is-in-view");
          item.inert = false;
          observer.unobserve(item);
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
    );

    items.forEach((item) => {
      item.inert = true;
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="mx-auto mb-[clamp(6rem,12vw,10rem)] mt-[clamp(7rem,16vh,11rem)] grid w-[min(1100px,calc(100vw-2rem))] grid-cols-1 gap-6 overflow-x-clip font-clarity text-[clamp(.95rem,calc(var(--codeTextFontSize)*.6),1.25rem)] text-text-primary md:grid-cols-12 max-[520px]:mb-[clamp(8rem,24vw,10rem)] [[hidden]]:hidden"
      id="homeHighlights"
      aria-label={isFinnish ? "Tutustu sivun sisältöön" : "Explore the site"}
      ref={sectionRef}
    >
      <article className="homeHighlightItem relative isolate invisible col-span-1 box-border cursor-pointer overflow-hidden rounded-lg border border-white/10 bg-surface p-[clamp(1.35rem,4vw,2.5rem)] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_24px_60px_-36px_rgba(0,0,0,.85)] transition-[border-color,box-shadow] duration-200 [--highlight-sequence-delay:0s] before:pointer-events-none before:absolute before:-right-20 before:-top-24 before:size-80 before:rounded-full before:bg-[radial-gradient(circle,rgba(255,215,0,.12)_0%,transparent_68%)] before:content-[''] hover:border-primary/40 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_28px_70px_-30px_rgba(255,215,0,0.14)] md:col-span-12 [&.is-in-view]:visible motion-reduce:visible" onClick={() => onNavigate("about")}>
        <div className="relative z-1 grid items-center gap-6 md:grid-cols-[auto_minmax(0,1fr)]">
          <button
            className="inline-flex size-fit cursor-pointer items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-2.5 font-code text-[.65em] tracking-[.14em] text-primary transition-[border-color,background-color,transform] duration-200 [--highlight-entry-offset:-2rem] [.homeHighlightItem.is-in-view_&]:animate-[homeHighlightEnter_.45s_cubic-bezier(.22,1,.36,1)_both] [.homeHighlightItem.is-in-view_&]:[animation-delay:calc(.08s+var(--highlight-sequence-delay))] hover:border-primary/45 hover:bg-primary/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:animate-none! [@media(min-width:801px)_and_(hover:hover)_and_(pointer:fine)]:hover:-translate-y-px"
            type="button"
            aria-label={isFinnish ? "Lue lisää minusta" : "Learn more about me"}
            onClick={(event) => { event.stopPropagation(); onNavigate("about"); }}
          >
            <span className="material-symbols-outlined text-[1.4em]" aria-hidden="true">
              info
            </span>
            <span>{isFinnish ? "PROFIILI" : "PROFILE"}</span>
          </button>
          <div className="min-w-0 [--highlight-entry-offset:2rem] [.homeHighlightItem.is-in-view_&]:animate-[homeHighlightEnter_.45s_cubic-bezier(.22,1,.36,1)_both] [.homeHighlightItem.is-in-view_&]:[animation-delay:calc(.2s+var(--highlight-sequence-delay))] motion-reduce:animate-none!">
            <p className="mb-3 font-code text-[.80em] tracking-[.12em] leading-[1.55] text-primary text-shadow-none">
              {isFinnish ? "01 / MINUSTA" : "01 / ABOUT ME"}
            </p>
            <h2 className="mb-3 mt-0 text-balance font-display text-[clamp(1.75rem,3.6vw,2.6rem)] font-extrabold tracking-[-.03em] leading-[1.08] text-text-primary">
              {"Full-Stack Engineer."}
            </h2>
            <p className="m-0 max-w-3xl text-[.9em] leading-[1.65] text-text-muted">
              {isFinnish
                ? "Tunnistan turhat mutkat työnkulussa ja rakennan työkalut, jotka tekevät arjesta sujuvampaa."
                : "I spot the frustrating bits in a workflow and build tools that make everyday work smoother."}
            </p>
            <button
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border-0 bg-primary px-5 py-2.5 text-[.78em] font-bold text-[#211C0D] transition-[background-color,transform] duration-200 font-clarity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary [&>span]:transition-transform [&>span]:duration-200 hover:bg-[#ffe34d] hover:[&>span]:translate-x-0.75 [@media(min-width:801px)_and_(hover:hover)_and_(pointer:fine)]:hover:-translate-y-px"
              type="button"
              onClick={(event) => { event.stopPropagation(); onNavigate("about"); }}
            >
              {isFinnish ? "Lue lisää" : "More about me"} <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </article>

      <article className="homeHighlightItem relative isolate invisible col-span-1 box-border flex min-h-80 cursor-pointer flex-col rounded-lg border border-white/10 bg-surface p-[clamp(1.35rem,3vw,2rem)] text-left shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_24px_60px_-36px_rgba(0,0,0,.85)] transition-[border-color,box-shadow] duration-200 [--highlight-sequence-delay:.16s] hover:border-primary/40 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_28px_70px_-30px_rgba(255,215,0,0.14)] md:col-span-6 [&.is-in-view]:visible motion-reduce:visible" onClick={() => onNavigate("projects")}>
        <button
          className="mb-8 inline-flex size-fit cursor-pointer items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-primary transition-[border-color,background-color,transform] duration-200 [--highlight-entry-offset:-2rem] [.homeHighlightItem.is-in-view_&]:animate-[homeHighlightEnter_.45s_cubic-bezier(.22,1,.36,1)_both] [.homeHighlightItem.is-in-view_&]:[animation-delay:calc(.08s+var(--highlight-sequence-delay))] hover:border-primary/30 hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:animate-none! [@media(min-width:801px)_and_(hover:hover)_and_(pointer:fine)]:hover:-translate-y-px"
          type="button"
          aria-label={isFinnish ? "Tutki projekteja" : "Explore projects"}
          onClick={(event) => { event.stopPropagation(); onNavigate("projects"); }}
        >
          <span className="material-symbols-outlined text-[1.25em]" aria-hidden="true">
            folder_open
          </span>
          <span className="font-code text-[.58em] tracking-[.14em]">{isFinnish ? "TYÖT" : "WORK"}</span>
        </button>
        <div className="min-w-0 [--highlight-entry-offset:2rem] [.homeHighlightItem.is-in-view_&]:animate-[homeHighlightEnter_.45s_cubic-bezier(.22,1,.36,1)_both] [.homeHighlightItem.is-in-view_&]:[animation-delay:calc(.2s+var(--highlight-sequence-delay))] motion-reduce:animate-none!">
          <p className="mb-3 font-code text-[.7em] tracking-[.12em] leading-[1.55] text-primary text-shadow-none">
            {isFinnish ? "02 / PROJEKTIT" : "02 / PROJECTS"}
          </p>
          <h2 className="mb-3 mt-0 text-balance font-display text-[clamp(1.45rem,2.5vw,1.95rem)] font-extrabold tracking-[-.03em] leading-[1.08] text-text-primary">
            {isFinnish ? "Valittuja ohjelmistoprojekteja" : "Selected software projects"}
            <span className="yellowText">.</span>
          </h2>
          <p className="m-0 text-[.88em] leading-[1.65] text-text-muted">
            {isFinnish
              ? "Kurkista projekteihin, kokeiluihin ja työn alla oleviin ideoihin. Kokeile demoja tai tutustu koodiin."
              : "Explore projects, experiments, and ideas in progress. Try the demos or take a look at the code."}
          </p>
        </div>
        <button
          className="mt-auto inline-flex cursor-pointer items-center gap-2 self-start border-0 bg-transparent pt-7 text-[.8em] font-bold text-primary font-clarity transition-[color,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary [&>span]:transition-transform [&>span]:duration-200 hover:text-[#ffe34d] hover:[&>span]:translate-x-0.75 [@media(min-width:801px)_and_(hover:hover)_and_(pointer:fine)]:hover:-translate-y-px"
          type="button"
          onClick={(event) => { event.stopPropagation(); onNavigate("projects"); }}
        >
          {isFinnish ? "Katso projektit" : "Explore projects"} <span aria-hidden="true">→</span>
        </button>
      </article>

      <article className="homeHighlightItem relative isolate invisible col-span-1 box-border flex min-h-80 cursor-pointer flex-col rounded-lg border border-white/10 bg-surface p-[clamp(1.35rem,3vw,2rem)] text-left shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_24px_60px_-36px_rgba(0,0,0,.85)] transition-[border-color,box-shadow] duration-200 [--highlight-sequence-delay:.32s] hover:border-primary/40 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_28px_70px_-30px_rgba(255,215,0,0.14)] md:col-span-6 [&.is-in-view]:visible motion-reduce:visible" onClick={() => onNavigate("contact")}>
        <button
          className="mb-8 inline-flex size-fit cursor-pointer items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-(--accent) transition-[border-color,background-color,transform] duration-200 [--highlight-entry-offset:-2rem] [.homeHighlightItem.is-in-view_&]:animate-[homeHighlightEnter_.45s_cubic-bezier(.22,1,.36,1)_both] [.homeHighlightItem.is-in-view_&]:[animation-delay:calc(.08s+var(--highlight-sequence-delay))] hover:border-accent/30 hover:bg-accent/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:animate-none! [@media(min-width:801px)_and_(hover:hover)_and_(pointer:fine)]:hover:-translate-y-px"
          type="button"
          aria-label={isFinnish ? "Ota yhteyttä" : "Get in touch"}
          onClick={(event) => { event.stopPropagation(); onNavigate("contact"); }}
        >
          <span className="material-symbols-outlined text-[1.25em]" aria-hidden="true">
            alternate_email
          </span>
          <span className="font-code text-[.58em] tracking-[.14em]">{isFinnish ? "YHTEYS" : "CONTACT"}</span>
        </button>
        <div className="min-w-0 [--highlight-entry-offset:2rem] [.homeHighlightItem.is-in-view_&]:animate-[homeHighlightEnter_.45s_cubic-bezier(.22,1,.36,1)_both] [.homeHighlightItem.is-in-view_&]:[animation-delay:calc(.2s+var(--highlight-sequence-delay))] motion-reduce:animate-none!">
          <p className="mb-3 font-code text-[.7em] tracking-[.12em] leading-[1.55] text-primary text-shadow-none">
            {isFinnish ? "03 / JUTELLAAN" : "03 / LET'S TALK"}
          </p>
          <h2 className="mb-3 mt-0 text-balance font-display text-[clamp(1.45rem,2.5vw,1.95rem)] font-extrabold tracking-[-.03em] leading-[1.08] text-text-primary">
            {isFinnish
              ? "Onko mielessäsi idea tai projekti? Jutellaan."
              : "Have an idea or project in mind? Let's talk."}
          </h2>
          <p className="m-0 text-[.88em] leading-[1.65] text-text-muted">
            {isFinnish
              ? "Etsitkö kehittäjää tai haluat vaihtaa ajatuksia? Laita viestiä."
              : "Looking for a developer or want to talk through an idea? Send me a note."}
          </p>
        </div>
        <button
          className="mt-auto inline-flex cursor-pointer items-center gap-2 self-start border-0 bg-transparent pt-7 text-[.8em] font-bold text-primary font-clarity transition-[color,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary [&>span]:transition-transform [&>span]:duration-200 hover:text-[#ffe34d] hover:[&>span]:translate-x-0.75 [@media(min-width:801px)_and_(hover:hover)_and_(pointer:fine)]:hover:-translate-y-px"
          type="button"
          onClick={(event) => { event.stopPropagation(); onNavigate("contact"); }}
        >
          {isFinnish ? "Ota yhteyttä" : "Get in touch"} <span aria-hidden="true">→</span>
        </button>
      </article>
    </section>
  );
}

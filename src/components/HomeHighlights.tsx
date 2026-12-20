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
      className="mx-auto mb-[clamp(4rem,9vw,8rem)] mt-[clamp(5rem,12vh,8rem)] grid w-(--contentWidth) max-w-[calc(100vw-2rem)] gap-[clamp(2.5rem,8vw,6rem)] overflow-x-clip text-text-primary font-clarity text-[clamp(.95rem,calc(var(--codeTextFontSize)*.6),1.25rem)] max-[520px]:mb-[clamp(8rem,24vw,10rem)] max-[520px]:gap-[clamp(4.5rem,18vw,5.5rem)] [[hidden]]:hidden"
      id="homeHighlights"
      aria-label={isFinnish ? "Tutustu sivun sisältöön" : "Explore the site"}
      ref={sectionRef}
    >
      <article className="homeHighlightItem relative isolate box-border grid grid-cols-[minmax(4.5em,.32fr)_minmax(0,1fr)] items-center gap-[clamp(1rem,4vw,2.4rem)] rounded-[18px] border border-white/10 bg-surface p-[clamp(1.2rem,4vw,2.2rem)] shadow-[0_14px_34px_rgba(0,0,0,.18)] invisible transition-[border-color,box-shadow] duration-200 [--highlight-sequence-delay:0s] hover:border-primary/30 hover:shadow-[0_18px_42px_rgba(0,0,0,.24)] [&.is-in-view]:visible motion-reduce:visible max-[520px]:grid-cols-[minmax(3.4rem,.24fr)_minmax(0,1fr)] max-[520px]:gap-[.8rem] max-[520px]:p-[1.2rem] max-[520px]:text-left">
        <button
          className="grid cursor-pointer justify-items-center gap-[.55em] border-0 bg-transparent p-0 text-primary transition-[filter,transform] duration-200 [font:inherit] [--highlight-entry-offset:-2rem] [.homeHighlightItem.is-in-view_&]:animate-[homeHighlightEnter_.45s_cubic-bezier(.22,1,.36,1)_both] [.homeHighlightItem.is-in-view_&]:[animation-delay:calc(.08s+var(--highlight-sequence-delay))] focus-visible:outline-[2px_solid_var(--primary)] focus-visible:outline-offset-[6px] motion-reduce:animate-none! [@media(min-width:801px)_and_(hover:hover)_and_(pointer:fine)]:hover:-translate-y-px [@media(min-width:801px)_and_(hover:hover)_and_(pointer:fine)]:hover:brightness-[1.08]"
          type="button"
          aria-label={isFinnish ? "Lue lisää minusta" : "Learn more about me"}
          onClick={() => onNavigate("about")}
        >
          <span
            className="material-symbols-outlined leading-none text-[clamp(2.5em,6vw,3.35em)] [text-shadow:0_0_0_transparent] max-[520px]:text-[2.55em]"
            aria-hidden="true"
          >
            code
          </span>
          <span className="opacity-[.76] font-code text-[.53em] tracking-[.16em]">
            {isFinnish ? "MINUSTA" : "ABOUT"}
          </span>
        </button>
        <div className="min-w-0 [--highlight-entry-offset:2rem] [.homeHighlightItem.is-in-view_&]:animate-[homeHighlightEnter_.45s_cubic-bezier(.22,1,.36,1)_both] [.homeHighlightItem.is-in-view_&]:[animation-delay:calc(.2s+var(--highlight-sequence-delay))] motion-reduce:animate-none!">
          <p className="mb-[.65em] text-primary font-code text-[.65em] tracking-[.12em] leading-[1.55] text-shadow-none">
            {isFinnish ? "01 / MINUSTA" : "01 / ABOUT ME"}
          </p>
          <h2 className="mb-[.45em] mt-0 text-text-primary font-serif text-[clamp(1.3em,3.6vw,1.7em)] font-medium leading-[1.15] text-balance">
            {isFinnish ? "Full Stack -kehittäjä." : "Full-Stack developer."}
          </h2>
          <p className="m-0 text-text-muted text-[.86em] leading-[1.55]">
            {isFinnish
              ? "Tunnistan turhat mutkat työssä ja rakennan työkaluja, jotka tekevät arjesta sujuvampaa."
              : "I spot the frustrating bits in a workflow and build tools that make everyday work smoother."}
          </p>
          <button
            className="mt-[1em] inline-flex cursor-pointer items-center gap-[.6em] rounded-none border-0 border-b border-b-[rgba(255,215,0,.42)] bg-transparent py-[.45em] text-primary transition-[box-shadow,transform] duration-200 [font:inherit] text-[.8em] focus-visible:outline-[2px_solid_var(--primary)] focus-visible:outline-offset-[3px] [&>span]:transition-transform [&>span]:duration-200 [@media(min-width:801px)_and_(hover:hover)_and_(pointer:fine)]:hover:-translate-y-px [@media(min-width:801px)_and_(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_4px_14px_-10px_rgba(255,215,0,.85)] [@media(min-width:801px)_and_(hover:hover)_and_(pointer:fine)]:hover:[&>span]:translate-x-0.75"
            type="button"
            onClick={() => onNavigate("about")}
          >
            {isFinnish ? "Lue lisää minusta" : "More about me"} <span aria-hidden="true">→</span>
          </button>
        </div>
      </article>
      <article className="homeHighlightItem relative isolate box-border grid grid-cols-[minmax(0,1fr)_minmax(4.5em,.32fr)] items-center gap-[clamp(1rem,4vw,2.4rem)] rounded-[18px] border border-white/10 bg-surface p-[clamp(1.2rem,4vw,2.2rem)] text-right shadow-[0_14px_34px_rgba(0,0,0,.18)] invisible transition-[border-color,box-shadow] duration-200 [--highlight-sequence-delay:.16s] hover:border-primary/30 hover:shadow-[0_18px_42px_rgba(0,0,0,.24)] [&.is-in-view]:visible motion-reduce:visible max-[520px]:grid-cols-[minmax(0,1fr)_minmax(3.4rem,.24fr)] max-[520px]:gap-[.8rem] max-[520px]:p-[1.2rem] max-[520px]:text-left">
        <div className="col-start-1 row-start-1 min-w-0 [--highlight-entry-offset:-2rem] [.homeHighlightItem.is-in-view_&]:animate-[homeHighlightEnter_.45s_cubic-bezier(.22,1,.36,1)_both] [.homeHighlightItem.is-in-view_&]:[animation-delay:calc(.2s+var(--highlight-sequence-delay))] motion-reduce:animate-none!">
          <p className="mb-[.65em] text-primary font-code text-[.65em] tracking-[.12em] leading-[1.55] text-shadow-none">
            {isFinnish ? "02 / PROJEKTIT" : "02 / PROJECTS"}
          </p>
          <h2 className="mb-[.45em] mt-0 text-text-primary font-serif text-[clamp(1.3em,3.6vw,1.7em)] font-medium leading-[1.15] text-balance">
            {isFinnish ? "Valittuja ohjelmistoprojekteja" : "Selected software projects"}
            <span className="yellowText">.</span>
          </h2>
          <p className="m-0 text-text-muted text-[.86em] leading-[1.55]">
            {isFinnish
              ? "Kurkista projekteihin, kokeiluihin ja työn alla oleviin ideoihin. Kokeile demoja tai tutustu koodiin."
              : "Explore projects, experiments, and ideas in progress. Try the demos or take a look at the code."}
          </p>
          <button
            className="mt-[1em] inline-flex cursor-pointer items-center gap-[.6em] rounded-none border-0 border-b border-b-[rgba(255,215,0,.42)] bg-transparent py-[.45em] text-primary transition-[box-shadow,transform] duration-200 [font:inherit] text-[.8em] focus-visible:outline-[2px_solid_var(--primary)] focus-visible:outline-offset-[3px] [&>span]:transition-transform [&>span]:duration-200 [@media(min-width:801px)_and_(hover:hover)_and_(pointer:fine)]:hover:-translate-y-px [@media(min-width:801px)_and_(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_4px_14px_-10px_rgba(255,215,0,.85)] [@media(min-width:801px)_and_(hover:hover)_and_(pointer:fine)]:hover:[&>span]:translate-x-0.75"
            type="button"
            onClick={() => onNavigate("projects")}
          >
            {isFinnish ? "Katso projektit" : "Explore projects"} <span aria-hidden="true">→</span>
          </button>
        </div>
        <button
          className="col-start-2 row-start-1 grid cursor-pointer justify-items-center gap-[.55em] border-0 bg-transparent p-0 text-primary transition-[filter,transform] duration-200 [font:inherit] [--highlight-entry-offset:2rem] [.homeHighlightItem.is-in-view_&]:animate-[homeHighlightEnter_.45s_cubic-bezier(.22,1,.36,1)_both] [.homeHighlightItem.is-in-view_&]:[animation-delay:calc(.08s+var(--highlight-sequence-delay))] focus-visible:outline-[2px_solid_var(--primary)] focus-visible:outline-offset-[6px] motion-reduce:animate-none! [@media(min-width:801px)_and_(hover:hover)_and_(pointer:fine)]:hover:-translate-y-px [@media(min-width:801px)_and_(hover:hover)_and_(pointer:fine)]:hover:brightness-[1.08]"
          type="button"
          aria-label={isFinnish ? "Katso projektit" : "Explore projects"}
          onClick={() => onNavigate("projects")}
        >
          <span
            className="material-symbols-outlined leading-none text-[clamp(2.5em,6vw,3.35em)] [text-shadow:0_0_0_transparent] max-[520px]:text-[2.55em]"
            aria-hidden="true"
          >
            folder_open
          </span>
          <span className="opacity-[.76] font-code text-[.53em] tracking-[.16em]">
            {isFinnish ? "TYÖT" : "WORK"}
          </span>
        </button>
      </article>
      <article className="homeHighlightItem relative isolate box-border grid grid-cols-[minmax(4.5em,.32fr)_minmax(0,1fr)] items-center gap-[clamp(1rem,4vw,2.4rem)] rounded-[18px] border border-white/10 bg-surface p-[clamp(1.2rem,4vw,2.2rem)] shadow-[0_14px_34px_rgba(0,0,0,.18)] invisible transition-[border-color,box-shadow] duration-200 [--highlight-sequence-delay:.32s] hover:border-primary/30 hover:shadow-[0_18px_42px_rgba(0,0,0,.24)] [&.is-in-view]:visible motion-reduce:visible max-[520px]:grid-cols-[minmax(3.4rem,.24fr)_minmax(0,1fr)] max-[520px]:gap-[.8rem] max-[520px]:p-[1.2rem] max-[520px]:text-left">
        <button
          className="grid cursor-pointer justify-items-center gap-[.55em] border-0 bg-transparent p-0 text-primary transition-[filter,transform] duration-200 [font:inherit] [--highlight-entry-offset:-2rem] [.homeHighlightItem.is-in-view_&]:animate-[homeHighlightEnter_.45s_cubic-bezier(.22,1,.36,1)_both] [.homeHighlightItem.is-in-view_&]:[animation-delay:calc(.08s+var(--highlight-sequence-delay))] focus-visible:outline-[2px_solid_var(--primary)] focus-visible:outline-offset-[6px] motion-reduce:animate-none! [@media(min-width:801px)_and_(hover:hover)_and_(pointer:fine)]:hover:-translate-y-px [@media(min-width:801px)_and_(hover:hover)_and_(pointer:fine)]:hover:brightness-[1.08]"
          type="button"
          aria-label={isFinnish ? "Ota yhteyttä" : "Get in touch"}
          onClick={() => onNavigate("contact")}
        >
          <span
            className="material-symbols-outlined leading-none text-[clamp(2.5em,6vw,3.35em)] [text-shadow:0_0_0_transparent] max-[520px]:text-[2.55em]"
            aria-hidden="true"
          >
            alternate_email
          </span>
          <span className="opacity-[.76] font-code text-[.53em] tracking-[.16em]">
            {isFinnish ? "YHTEYS" : "CONTACT"}
          </span>
        </button>
        <div className="min-w-0 [--highlight-entry-offset:2rem] [.homeHighlightItem.is-in-view_&]:animate-[homeHighlightEnter_.45s_cubic-bezier(.22,1,.36,1)_both] [.homeHighlightItem.is-in-view_&]:[animation-delay:calc(.2s+var(--highlight-sequence-delay))] motion-reduce:animate-none!">
          <p className="mb-[.65em] text-primary font-code text-[.65em] tracking-[.12em] leading-[1.55] text-shadow-none">
            {isFinnish ? "03 / JUTELLAAN!" : "03 / LET'S TALK!"}
          </p>
          <h2 className="mb-[.45em] mt-0 text-text-primary font-serif text-[clamp(1.3em,3.6vw,1.7em)] font-medium leading-[1.15] text-balance">
            {isFinnish
              ? "Onko mielessäsi idea tai projekti? Jutellaan."
              : "Have an idea or project in mind? Let's talk."}
          </h2>
          <p className="m-0 text-text-muted text-[.86em] leading-[1.55]">
            {isFinnish
              ? "Etsitkö kehittäjää tai haluat vaihtaa ajatuksia? Laita viestiä."
              : "Looking for a developer or want to talk through an idea? Send me a note."}
          </p>
          <button
            className="mt-[1em] inline-flex cursor-pointer items-center gap-[.6em] rounded-none border-0 border-b border-b-[rgba(255,215,0,.42)] bg-transparent py-[.45em] text-primary transition-[box-shadow,transform] duration-200 [font:inherit] text-[.8em] focus-visible:outline-[2px_solid_var(--primary)] focus-visible:outline-offset-[3px] [&>span]:transition-transform [&>span]:duration-200 [@media(min-width:801px)_and_(hover:hover)_and_(pointer:fine)]:hover:-translate-y-px [@media(min-width:801px)_and_(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_4px_14px_-10px_rgba(255,215,0,.85)] [@media(min-width:801px)_and_(hover:hover)_and_(pointer:fine)]:hover:[&>span]:translate-x-0.75"
            type="button"
            onClick={() => onNavigate("contact")}
          >
            {isFinnish ? "Ota yhteyttä" : "Get in touch"} <span aria-hidden="true">→</span>
          </button>
        </div>
      </article>
    </section>
  );
}

import { useLayoutEffect, useRef } from "react";
import { useSitePreferences } from "../sitePreferences";
import type { Locale } from "../sitePreferences";
import type { PageId } from "../types";
import { AppSwitcher } from "./AppSwitcher";

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenGeneralInfo: () => void;
}

const navigationItems: { page: PageId; icon: string }[] = [
  { page: "home", icon: "home" },
  { page: "about", icon: "info" },
  { page: "projects", icon: "folder_open" },
  { page: "contact", icon: "alternate_email" },
];

interface PreferenceTogglesProps {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

function PreferenceToggles({ locale, setLocale }: PreferenceTogglesProps) {
  const isFinnish = locale === "fi";

  return (
    <button
      className="relative isolate box-border inline-flex h-9 w-17 shrink-0 cursor-pointer items-center rounded-full border-0 bg-transparent p-0.75 text-[0.7rem]/none font-bold tracking-[0.04em] outline-none before:absolute before:inset-0 before:-z-10 before:rounded-full before:border before:border-white/16 before:bg-surface/95 before:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_2px_10px_rgba(0,0,0,0.24)] before:transition-[border-color,background-color] before:duration-180 before:ease-linear hover:before:border-primary/70 hover:before:bg-surface-raised focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary focus-visible:shadow-[0_0_0_2px_var(--background)] motion-reduce:before:transition-none max-[800px]:h-11 max-[800px]:w-16 max-[800px]:py-2 max-[800px]:before:inset-y-1.25 max-[360px]:w-15"
      type="button"
      role="switch"
      aria-checked={isFinnish}
      aria-label={isFinnish ? "Vaihda englannin kieleen" : "Switch to Finnish"}
      onClick={() => setLocale(isFinnish ? "en" : "fi")}
    >
      <span className={`relative z-10 inline-grid flex-1 place-items-center transition-colors duration-180 ${isFinnish ? "text-[#d3d5d9]" : "text-(--toggle-active-text)"}`}>EN</span>
      <span className={`relative z-10 inline-grid flex-1 place-items-center transition-colors duration-180 ${isFinnish ? "text-(--toggle-active-text)" : "text-[#d3d5d9]"}`}>FI</span>
      <span className={`absolute top-0.75 bottom-0.75 left-0.75 z-0 w-[calc(50%-3px)] rounded-full bg-[linear-gradient(135deg,#ffe45c,var(--primary))] shadow-[0_2px_5px_rgba(0,0,0,0.2)] transition-transform duration-240 ease-[cubic-bezier(.2,.75,.25,1)] motion-reduce:transition-none max-[800px]:top-2 max-[800px]:bottom-2 ${isFinnish ? "translate-x-full" : ""}`} aria-hidden="true" />
    </button>
  );
}
export function Header({ activePage, onNavigate, onOpenGeneralInfo }: HeaderProps) {
  const { locale, setLocale } = useSitePreferences();
  const isFinnish = locale === "fi";
  const headerRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    function updateHeader() {
      const header = headerRef.current;
      if (!header) return;
      const isMobile = window.matchMedia("(max-width: 800px)").matches;
      const viewportHeight = window.innerHeight;
      const viewportWidth = window.innerWidth;
      const progress = Math.min(Math.max(window.scrollY / 360, 0), 1);
      const sizeProgress = isMobile ? 0 : progress;
      const topHeight = isMobile ? 75 : Math.max(viewportHeight * 0.1, 100);
      const compactHeight = isMobile ? 64 : 72;
      const height = topHeight + (compactHeight - topHeight) * sizeProgress;
      const compactWidth = isMobile ? viewportWidth - viewportHeight * 0.02 : Math.min(1120, viewportWidth - 48);
      const topWidth = isMobile ? compactWidth : Math.min(1180, viewportWidth - 80);
      const width = topWidth + (compactWidth - topWidth) * sizeProgress;
      const contentWidth = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--contentWidth"));
      const originalIconSize = isMobile ? 22 : Math.min(topHeight * 0.65, contentWidth * 0.065);
      const iconSize = originalIconSize * (height / topHeight);
      const tabIconSize = isMobile ? 22 : 20 + 8 * (1 - progress);
      const activeIconScale = (tabIconSize + 16) / tabIconSize;

      header.style.width = `${width}px`;
      header.style.setProperty("--mainHeaderHeight", `${height}px`);
      header.parentElement?.style.setProperty("--currentHeaderHeight", `${height}px`);
      header.style.setProperty("--tabIconSize", `${iconSize}px`);
      header.style.setProperty("--headerActiveIconScale", `${activeIconScale}`);
      header.style.setProperty("--headerFillOpacity", `${1 - progress}`);
      header.style.setProperty("--headerActiveIconProgress", `${progress * 100}%`);
      header.style.setProperty("--tabColor", `color-mix(in oklab, #211C0D ${Math.round((1 - progress) * 100)}%, var(--primary))`);
      header.style.setProperty("--headerBorderWidth", `${progress * 2}px`);
      header.style.setProperty("--headerBlur", `${progress * 12}px`);
      header.style.setProperty("--headerShadowOpacity", `${progress * 0.3}`);
    }

    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("resize", updateHeader);
    document.addEventListener("visibilitychange", updateHeader);
    updateHeader();

    return () => {
      window.removeEventListener("scroll", updateHeader);
      window.removeEventListener("resize", updateHeader);
      document.removeEventListener("visibilitychange", updateHeader);
      headerRef.current?.parentElement?.style.removeProperty("--currentHeaderHeight");
    };
  }, []);

  return (
    <div id="mainHeaderSlot" className="pointer-events-none sticky top-[1.75vh] z-20 mx-auto mt-[1.75vh] box-border h-[max(10vh,100px)] w-full max-[800px]:h-18.75">
      <header ref={headerRef} id="mainHeader" className="pointer-events-auto absolute top-0 left-1/2 z-1 box-border flex h-(--mainHeaderHeight) min-h-(--mainHeaderHeight) w-[min(1180px,calc(100vw-80px))] -translate-x-1/2 items-center rounded-3xl [--mainHeaderHeight:max(10vh,100px)] [--headerActiveIconProgress:0%] [--tabColor:#211c0d] [--headerItemHeight:calc(var(--mainHeaderHeight)*0.8)] [--logoSize:calc(var(--mainHeaderHeight)*0.7)] [--logoMarginLeft:calc((var(--mainHeaderHeight)-var(--headerBorderWidth,0px)*2-56px)/2)] [--tabIconSize:var(--headerTextFontSize)] [--headerTextFontSize:min(calc(var(--mainHeaderHeight)*0.65),calc(var(--contentWidth)*0.065))] [--tabButtonBorderRadius:calc(var(--headerItemHeight)/2.4)] [border:var(--headerBorderWidth,0px)_solid_#ffd700] bg-[linear-gradient(-45deg,rgba(153,101,21,var(--headerFillOpacity,1))_0%,rgba(255,215,0,var(--headerFillOpacity,1))_100%),linear-gradient(rgba(20,20,20,calc(0.88*(1-var(--headerFillOpacity,1)))),rgba(20,20,20,calc(0.88*(1-var(--headerFillOpacity,1)))))] [-webkit-backdrop-filter:blur(var(--headerBlur,0px))] [backdrop-filter:blur(var(--headerBlur,0px))] [box-shadow:inset_0_1px_0_0_rgba(255,255,255,0.12),0_12px_30px_rgba(0,0,0,var(--headerShadowOpacity,0))] [transition:width_120ms_cubic-bezier(.22,.61,.36,1),--mainHeaderHeight_120ms_cubic-bezier(.22,.61,.36,1),--tabIconSize_120ms_cubic-bezier(.22,.61,.36,1),--headerFillOpacity_100ms_linear,--headerBorderWidth_100ms_linear,--headerBlur_100ms_linear,--headerShadowOpacity_100ms_linear,--tabColor_100ms_linear] motion-reduce:transition-none motion-reduce:animate-none max-[800px]:h-18.75 max-[800px]:min-h-18.75 max-[800px]:w-[calc(100vw-2vh)] max-[800px]:[--mainHeaderHeight:75px] max-[800px]:[--logoMarginLeft:9.5px] max-[800px]:[--tabIconSize:22px] max-[800px]:border-0 max-[800px]:shadow-[inset_0_0_0_2px_rgba(255,215,0,calc(1-var(--headerFillOpacity,1))),inset_0_1px_0_0_rgba(255,255,255,0.12),0_12px_30px_rgba(0,0,0,var(--headerShadowOpacity,0))] max-[360px]:[--logoSize:45px]">
        <AppSwitcher
          currentApp="portfolio"
          labels={{
            open: isFinnish ? "Avaa sovellusvalikko" : "Open applications menu",
            close: isFinnish ? "Sulje sovellusvalikko" : "Close applications menu",
            menu: isFinnish ? "Sovellukset" : "Applications",
            hint: isFinnish ? "Kokeile muita sovelluksiani!" : "Try my other apps!",
            portfolio: "Portfolio Website",
            pharmacy: "Pharmacy Finder",
            knowdium: "knowdium!",
            shifty: "shifty",
          }}
          assets={{
            portfolio: "/assets/images/logo.svg",
            pharmacy: "/assets/images/pharmacy-finder-logo.svg",
            knowdium: "/assets/images/knowdium-logo.svg",
            knowdiumWordmark: "/assets/images/Honk-styled-text-transparent-1x-319x81px.png",
            shifty: "/assets/images/shifty-logo.svg",
          }}
        />
        <div id="headerTabsetContainer" className="relative z-1 box-border flex h-full w-full items-center justify-center max-[800px]:justify-end max-[800px]:pl-[calc(var(--logoSize)+2*var(--logoMarginLeft))] max-[800px]:pr-[calc(var(--logoSize)+2*var(--logoMarginLeft))] max-[360px]:pr-16.5">
          <nav className="flex h-(--headerItemHeight) w-(--headerTabsetWidth) flex-[0_0_var(--headerTabsetWidth)] items-center justify-evenly max-[800px]:min-w-0 max-[800px]:w-full max-[800px]:flex-[1_1_auto]" id="headerTabset" aria-label={isFinnish ? "Päänavigaatio" : "Main navigation"}>
            {navigationItems.map(({ page, icon }) => {
              const isActive = page === activePage;
              const label = isFinnish
                ? { home: "Etusivu", about: "Minusta", projects: "Projektit", contact: "Yhteys" }[page]
                : { home: "Home", about: "About", projects: "Projects", contact: "Contact" }[page];
              return (
                <button
                  className={`relative box-border flex h-full min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-2xl border-0 bg-transparent px-1 py-[calc(var(--headerItemHeight)*0.1+1px)] font-display text-(length:--headerTextFontSize) tracking-[-0.01em] text-(--tabColor) outline-none transition-[color,filter] duration-200 ease-in-out before:absolute before:h-[calc(100%-6px)] before:w-[calc(100%-6px)] before:rounded-2xl before:border before:border-transparent before:bg-white/8 before:opacity-0 before:shadow-none before:transition-[opacity,border-color,background-color,box-shadow] before:duration-200 after:absolute after:bottom-1 after:left-1/2 after:h-0.5 after:w-5 after:-translate-x-1/2 after:rounded-full after:bg-primary after:opacity-0 after:shadow-[0_0_8px_rgba(255,215,0,0.45)] after:transition-opacity after:duration-200 focus-visible:before:opacity-100 focus-visible:before:border-primary focus-visible:before:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12),0_0_0_2px_var(--background),0_0_0_4px_var(--primary)] hover:before:opacity-100 hover:before:border-white/18 hover:before:bg-white/12 motion-reduce:transition-none motion-reduce:before:transition-none motion-reduce:after:transition-none ${isActive ? "before:border-white/18 before:bg-white/14 before:opacity-100 before:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.18),0_8px_18px_rgba(0,0,0,0.12)] after:opacity-100" : ""}`}
                  id={`${page}TabButton`}
                  key={page}
                  type="button"
                  aria-label={label}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => onNavigate(page)}
                >
                  <span className={`material-symbols-outlined relative block origin-center text-[calc(20px+8px*var(--headerFillOpacity,1))] leading-none tracking-normal normal-case [direction:ltr] font-features-['liga'] [-webkit-font-feature-settings:'liga'] [-webkit-font-smoothing:antialiased] whitespace-nowrap wrap-normal transition-[font-size,filter] duration-240 ease-[cubic-bezier(.2,.75,.25,1)] motion-reduce:transition-none max-[800px]:text-[22px] ${isActive ? "drop-shadow-[0_2px_8px_rgba(0,0,0,0.18)]" : ""}`} aria-hidden="true">{icon}</span>
                  <span className="relative whitespace-nowrap font-display text-xs/3 font-semibold tracking-[-0.01em] max-[800px]:text-[0.625rem]" aria-hidden="true">{label}</span>
                </button>
              );
            })}
          </nav>
        </div>
        <div className="absolute top-1/2 right-[clamp(14px,1.5vw,22px)] z-2 flex -translate-y-1/2 items-center max-[800px]:right-2.25 max-[360px]:right-1.5" role="group" aria-label={isFinnish ? "Sivuston asetukset" : "Site preferences"}>
          <PreferenceToggles locale={locale} setLocale={setLocale} />
        </div>
      </header>
      {activePage === "home" && (
        <button className="pointer-events-auto absolute top-[calc(var(--currentHeaderHeight,max(10vh,100px))+0.6rem)] right-[max(24px,calc((100%-1120px)/2+22px))] z-21 box-border grid h-10.5 w-10.5 cursor-pointer place-items-center border-0 bg-transparent p-0 text-amber-400/85 transition-[color,filter] duration-200 hover:text-primary hover:drop-shadow-[0_0_8px_rgba(255,215,0,0.45)] focus-visible:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary focus-visible:drop-shadow-[0_0_8px_rgba(255,215,0,0.45)] max-[800px]:top-[calc(var(--currentHeaderHeight,75px)+0.6rem)] max-[800px]:right-[calc(1vh+21px)] max-[800px]:h-10 max-[800px]:w-10 max-[360px]:right-[calc(1vh+16px)]" type="button" aria-label={isFinnish ? "Tietoa sivustosta" : "About this website"} aria-haspopup="dialog" onClick={onOpenGeneralInfo}>
          <span className="material-symbols-outlined text-[1.35rem] [font-variation-settings:'FILL'_0,'wght'_500,'GRAD'_0,'opsz'_24]" aria-hidden="true">info</span>
        </button>
      )}
    </div>
  );
}

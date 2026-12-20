import type { FormEvent } from "react";
import { useSitePreferences } from "../sitePreferences";

function prepareEmail(event: FormEvent<HTMLFormElement>, isFinnish: boolean) {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);
  const subject = `${isFinnish ? "Viesti portfolion kautta" : "Portfolio message from"} ${formData.get("name")}`;
  const body = [
    `${isFinnish ? "Nimi" : "Name"}: ${formData.get("name")}`,
    `${isFinnish ? "Sähköposti" : "Email"}: ${formData.get("email")}`,
    "",
    `${isFinnish ? "Viesti" : "Message"}:`,
    formData.get("message"),
  ].join("\n");

  window.location.href =
    "mailto:juho.m.hiltunen@gmail.com" +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;
}

export function ContactPage() {
  const { locale } = useSitePreferences();
  const isFinnish = locale === "fi";
  return (
    <>
      <h1 className="sectionTitle" id="contactPageTitle" tabIndex={-1}>
        {isFinnish ? "Ota yhteyttä" : "Get in touch"}
      </h1>
      <div className="sectionContainer rounded-[18px] py-[1.3em] shadow-[0_18px_42px_rgba(0,0,0,.22)]">
        <h2 className="m-0 mb-4 text-[clamp(1.3em,3.6vw,1.7em)] leading-[1.2] font-bold text-text-primary font-serif text-balance">
          {isFinnish ? "Onko mielessäsi " : "Have an idea or project? "}
          <span className="yellowText pulsingText">{isFinnish ? "idea tai projekti?" : "Let’s talk."}</span>
        </h2>
        <div
          className="mb-[1.6em] flex flex-wrap gap-[.75em]"
          aria-label={isFinnish ? "Ota yhteyttä suoraan" : "Contact me directly"}
        >
          <a
            className="inline-flex min-w-0 items-center gap-[.55em] rounded-lg border border-(--border-subtle) bg-surface-raised px-[.8em] py-[.65em] text-[.85em] leading-[1.3] text-primary no-underline transition-[background-color,border-color,color] duration-180 min-[801px]:hover:border-[rgba(255,215,0,.42)] min-[801px]:hover:bg-[rgba(255,215,0,.07)]"
            href="mailto:juho.m.hiltunen@gmail.com"
          >
            <span className="material-symbols-outlined text-[1.3em]" aria-hidden="true">
              mail
            </span>
            <span>
              {isFinnish ? "Sähköposti" : "Email"}
              <small className="block text-[.75em] text-text-muted">juho.m.hiltunen@gmail.com</small>
            </span>
          </a>
          <a
            className="inline-flex min-w-0 items-center gap-[.55em] rounded-lg border border-(--border-subtle) bg-surface-raised px-[.8em] py-[.65em] text-[.85em] leading-[1.3] text-primary no-underline transition-[background-color,border-color,color] duration-180 min-[801px]:hover:border-[rgba(255,215,0,.42)] min-[801px]:hover:bg-[rgba(255,215,0,.07)]"
            href="https://www.linkedin.com/in/hiltunenjuho/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={isFinnish ? "Avaa LinkedIn-profiili uudessa välilehdessä" : "Open LinkedIn profile in a new tab"}
          >
            <span className="material-symbols-outlined text-[1.3em]" aria-hidden="true">
              link
            </span>
            <span>
              LinkedIn <small className="block text-[.75em] text-text-muted">linkedin.com/in/hiltunenjuho</small>
            </span>
          </a>
          <a
            className="inline-flex min-w-0 items-center gap-[.55em] rounded-lg border border-(--border-subtle) bg-surface-raised px-[.8em] py-[.65em] text-[.85em] leading-[1.3] text-primary no-underline transition-[background-color,border-color,color] duration-180 min-[801px]:hover:border-[rgba(255,215,0,.42)] min-[801px]:hover:bg-[rgba(255,215,0,.07)]"
            href="https://github.com/hiltunenjuho"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={isFinnish ? "Avaa GitHub-profiili uudessa välilehdessä" : "Open GitHub profile in a new tab"}
          >
            <span className="material-symbols-outlined text-[1.3em]" aria-hidden="true">
              code
            </span>
            <span>
              GitHub <small className="block text-[.75em] text-text-muted">github.com/hiltunenjuho</small>
            </span>
          </a>
        </div>
        <form
          className="grid gap-[.65em]"
          id="contactForm"
          aria-describedby="contactFormNote"
          onSubmit={(event) => prepareEmail(event, isFinnish)}
        >
          <p className="m-0 mb-[.4em] text-[.8em] leading-normal text-text-muted" id="contactFormNote">
            {isFinnish
              ? "Lähetys avaa sähköpostisovelluksesi valmiilla viestillä. Voit tarkistaa sen ennen lähettämistä."
              : "This opens your email app with a draft ready to review and send."}
          </p>
          <label className="text-[.85em] text-primary" htmlFor="contactName">
            {isFinnish ? "Nimi" : "Name"}
          </label>
          <input
            className="box-border w-full rounded-[7px] border border-[rgba(255,240,0,.16)] bg-[rgba(0,0,0,.28)] px-[.8em] py-[.7em] text-[.85em] text-text-primary shadow-[inset_0_1px_5px_rgba(0,0,0,.24)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            id="contactName"
            name="name"
            type="text"
            autoComplete="name"
            required
          />
          <label className="text-[.85em] text-primary" htmlFor="contactEmail">
            {isFinnish ? "Sähköposti" : "Email"}
          </label>
          <input
            className="box-border w-full rounded-[7px] border border-[rgba(255,240,0,.16)] bg-[rgba(0,0,0,.28)] px-[.8em] py-[.7em] text-[.85em] text-text-primary shadow-[inset_0_1px_5px_rgba(0,0,0,.24)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            id="contactEmail"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
          <label className="text-[.85em] text-primary" htmlFor="contactMessage">
            {isFinnish ? "Viesti" : "Message"}
          </label>
          <textarea
            className="box-border min-h-[8em] w-full resize-y rounded-[7px] border border-[rgba(255,240,0,.16)] bg-[rgba(0,0,0,.28)] px-[.8em] py-[.7em] text-[.85em] text-text-primary shadow-[inset_0_1px_5px_rgba(0,0,0,.24)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            id="contactMessage"
            name="message"
            rows={5}
            required
          />
          <button
            className="mt-[.5em] cursor-pointer justify-self-start rounded-[9px] border border-[rgba(255,215,0,.38)] bg-[rgba(255,215,0,.07)] px-4 py-[.7em] font-inherit text-primary transition-[background-color,border-color,color] duration-180 min-[801px]:hover:bg-[rgba(255,215,0,.14)]"
            type="submit"
          >
            {isFinnish ? "Avaa viesti sähköpostissa" : "Open email draft"}
          </button>
        </form>
      </div>
    </>
  );
}

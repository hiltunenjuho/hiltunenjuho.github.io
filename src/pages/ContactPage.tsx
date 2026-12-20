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
      <section className="mt-12 mb-12 grid w-[min(1100px,calc(100vw-2rem))] grid-cols-1 gap-10 md:mt-16 md:mb-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="m-0 mb-5 font-display text-[clamp(1.85rem,3.4vw,2.6rem)] leading-[1.1] font-extrabold tracking-[-.03em] text-text-primary text-balance">
            {isFinnish ? "Onko mielessäsi " : "Have an idea or project? "}
            <span className="yellowText pulsingText">{isFinnish ? "idea tai projekti?" : "Let’s talk."}</span>
          </h2>
          <p className="m-0 mb-6 max-w-xl text-[.9em] leading-[1.7] text-text-muted" id="contactFormNote">
            {isFinnish
              ? "Lähetys avaa sähköpostisovelluksesi valmiilla viestillä. Voit tarkistaa sen ennen lähettämistä."
              : "This opens your email app with a draft ready to review and send."}
          </p>
          <div
            className="grid gap-3"
            aria-label={isFinnish ? "Ota yhteyttä suoraan" : "Contact me directly"}
          >
            <a
              className="inline-flex w-full min-w-0 items-center gap-3 rounded-2xl border border-white/10 bg-surface p-4 text-[.9em] leading-[1.3] text-primary no-underline shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] transition-[background-color,border-color,box-shadow] duration-180 hover:border-primary/40 hover:bg-white/5 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_28px_70px_-30px_rgba(255,215,0,0.14)]"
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
              className="inline-flex w-full min-w-0 items-center gap-3 rounded-2xl border border-white/10 bg-surface p-4 text-[.9em] leading-[1.3] text-primary no-underline shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] transition-[background-color,border-color,box-shadow] duration-180 hover:border-primary/40 hover:bg-white/5 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_28px_70px_-30px_rgba(255,215,0,0.14)]"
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
              className="inline-flex w-full min-w-0 items-center gap-3 rounded-2xl border border-white/10 bg-surface p-4 text-[.9em] leading-[1.3] text-primary no-underline shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] transition-[background-color,border-color,box-shadow] duration-180 hover:border-primary/40 hover:bg-white/5 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_28px_70px_-30px_rgba(255,215,0,0.14)]"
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
        </div>
        <form
          className="grid gap-3 rounded-2xl border border-white/10 bg-surface p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_24px_60px_-36px_rgba(0,0,0,.85)] transition-[border-color,box-shadow] duration-200 hover:border-primary/40 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_28px_70px_-30px_rgba(255,215,0,0.14)] sm:p-8 lg:col-span-7"
          id="contactForm"
          aria-describedby="contactFormNote"
          onSubmit={(event) => prepareEmail(event, isFinnish)}
        >
          <label className="text-[.85em] font-medium text-primary" htmlFor="contactName">
            {isFinnish ? "Nimi" : "Name"}
          </label>
          <input
            className="box-border w-full rounded-xl border border-white/10 bg-[#121212] px-4 py-3 text-[.9em] text-text-primary shadow-[inset_0_1px_3px_rgba(0,0,0,.25)] focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            id="contactName"
            name="name"
            type="text"
            autoComplete="name"
            required
          />
          <label className="text-[.85em] font-medium text-primary" htmlFor="contactEmail">
            {isFinnish ? "Sähköposti" : "Email"}
          </label>
          <input
            className="box-border w-full rounded-xl border border-white/10 bg-[#121212] px-4 py-3 text-[.9em] text-text-primary shadow-[inset_0_1px_3px_rgba(0,0,0,.25)] focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            id="contactEmail"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
          <label className="text-[.85em] font-medium text-primary" htmlFor="contactMessage">
            {isFinnish ? "Viesti" : "Message"}
          </label>
          <textarea
            className="box-border min-h-40 w-full resize-y rounded-xl border border-white/10 bg-[#121212] px-4 py-3 text-[.9em] text-text-primary shadow-[inset_0_1px_3px_rgba(0,0,0,.25)] focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            id="contactMessage"
            name="message"
            rows={5}
            required
          />
          <button
            className="mt-2 cursor-pointer justify-self-start rounded-full bg-primary px-6 py-3 font-bold text-[#211C0D] transition-[background-color,transform] duration-180 hover:bg-[#ffe34d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary min-[801px]:hover:-translate-y-0.5"
            type="submit"
          >
            {isFinnish ? "Avaa viesti sähköpostissa" : "Open email draft"}
          </button>
        </form>
      </section>
    </>
  );
}

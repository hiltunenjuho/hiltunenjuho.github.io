import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { KeyboardEvent, TransitionEvent } from "react";
import type { PageId } from "../types";

interface HeroProps {
  onNavigate: (page: PageId) => void;
  exitMinHeight: number | null;
  onLayoutTransitionEnd: (event: TransitionEvent<HTMLDivElement>) => void;
}

const typingFrames = ["i", "i ", "i b", "i bu", "i bui", "i buil", "i build", "i build(", "i build(\"", "i build(\"s", "i build(\"so", "i build(\"sof", "i build(\"soft", "i build(\"softw", "i build(\"softwr", "i build(\"softwra", "i build(\"softwrae", "i build(\"softwrae", "i build(\"softwrae", "i build(\"softwrae", "i build(\"softwra", "i build(\"softwr", "i build(\"softw", "i build(\"soft", "i build(\"sof", "i build(\"so", "i build(\"sot", "i build(\"sotf", "i build(\"sotfw", "i build(\"sotfwa", "i build(\"sotfwar", "i build(\"sotfware", "i build(\"sotfware", "i build(\"sotfware", "i build(\"sotfware", "i build(\"sotfwar", "i build(\"sotfwa", "i build(\"sotfw", "i build(\"sotf", "i build(\"sot", "i build(\"so", "i build(\"sof", "i build(\"soft", "i build(\"softw", "i build(\"softwa", "i build(\"softwae", "i build(\"softwaer", "i build(\"softwaer", "i build(\"softwaer", "i build(\"softwaer", "i build(\"softwae", "i build(\"softwa", "i build(\"softwar", "i build(\"software", "i build(\"software\"", "i build(\"software\")", "i build(\"software\");"];

export function Hero({ onNavigate, exitMinHeight, onLayoutTransitionEnd }: HeroProps) {
  const lastNameRef = useRef<HTMLSpanElement | null>(null);
  const [frameIndex, setFrameIndex] = useState(-1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFrameIndex(typingFrames.length - 1);
      return;
    }

    let timerId: number | undefined;

    function getStepDelay(index: number): number {
      const prev = index > 0 ? typingFrames[index - 1] : "";
      const curr = typingFrames[index];
      if (curr === prev) return 110;
      if (curr.length < prev.length) return 38;
      const added = curr.slice(-1);
      if ('.(");'.includes(added)) return 145;
      return 44 + ((index * 19) % 26);
    }

    function scheduleNext(step: number) {
      if (step >= typingFrames.length) return;
      timerId = window.setTimeout(() => {
        setFrameIndex(step);
        scheduleNext(step + 1);
      }, getStepDelay(step));
    }

    timerId = window.setTimeout(() => {
      setFrameIndex(0);
      scheduleNext(1);
    }, 1350);

    return () => {
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, []);

  useLayoutEffect(() => {
    const element = lastNameRef.current;
    if (!element) return;
    const updateLayout = () => {
      const bounds = element.getBoundingClientRect();
      document.documentElement.style.setProperty("--contentWidth", `${bounds.width}px`);
      document.documentElement.style.setProperty("--codeTextFontSize", `${Math.round(bounds.height * 0.175)}px`);
    };
    updateLayout();
    const observer = new ResizeObserver(updateLayout);
    observer.observe(element);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--contentWidth");
      document.documentElement.style.removeProperty("--codeTextFontSize");
    };
  }, []);

  function openProjects() {
    onNavigate("projects");
  }

  function handleBuildKeyDown(event: KeyboardEvent<HTMLSpanElement>) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProjects();
    }
  }

  const currentText = frameIndex >= 0 ? typingFrames[frameIndex] : "";
  const constPart = currentText.slice(0, 2);
  const buildPart = currentText.slice(2, 7);
  const openParenPart = currentText.slice(7, 8);
  const restPart = currentText.slice(8);
  const isSoftwareValid = restPart.startsWith("\"" + "software");
  const stringPart = restPart.replace(/\);?$/, "");
  const suffixPart = restPart.slice(stringPart.length);
  const isFinished = frameIndex === typingFrames.length - 1;

  return (
    <div
      className="relative z-1 flex cursor-default flex-col items-center max-[800px]:mt-[2%]"
      id="heroElement"
      style={exitMinHeight === null ? undefined : { minHeight: `${exitMinHeight}px` }}
      onTransitionEnd={onLayoutTransitionEnd}
    >
      <div className="flex min-w-max flex-col" id="heroContainer">
        <h1
          className="m-0 flex w-max max-w-full flex-col items-stretch self-center focus-visible:outline-[2px_solid_var(--primary)] focus-visible:outline-offset-[6px]"
          id="homePageTitle"
          tabIndex={-1}
        >
          <span
            className="m-0 flex items-baseline px-[calc(var(--heroFontSize)*0.14)] py-1.5 pl-[calc(2%+var(--heroFontSize)*0.14)] font-['Roboto_Condensed',sans-serif] text-[calc(var(--heroFontSize)*0.86)] font-semibold tracking-[-0.03em] leading-[.78] text-[#c4c8cf]"
            id="firstName"
          >
            <span className="inline-block origin-bottom animate-[firstNameAnimation_0.95s_1.0s_linear_both]">
              JUHO
            </span>
          </span>
          <span
            className="-mt-px m-0 flex opacity-0 animate-[lastNameAnimation_1.2s_1.35s_both] bg-[#C9A227] px-[calc(var(--heroFontSize)*0.14)] py-2.5 font-['Roboto_Condensed',sans-serif] text-(length:--heroFontSize) font-bold tracking-tighter leading-[.75] text-[#211C0D]"
            id="lastName"
            ref={lastNameRef}
          >
            HILTUNEN
          </span>
        </h1>
        <div
          className="mt-4 text-[#c4c8cf] notranslate font-code text-(length:--codeTextFontSize)"
          id="heroSubText"
        >
          <span className="relative inline-block min-h-[1.25em] whitespace-nowrap" id="typedText" lang="en" translate="no">
            {constPart}
            {buildPart && (
              <span
                className={`cursor-pointer ${buildPart === "build" ? "text-(--accent)" : "text-[#c4c8cf]"} transition-opacity duration-200 [@media(min-width:801px)_and_(hover:hover)_and_(pointer:fine)]:hover:opacity-80`}
                id="purpleTypedText"
                role="button"
                tabIndex={0}
                onClick={openProjects}
                onKeyDown={handleBuildKeyDown}
              >
                {buildPart}
              </span>
            )}
            {openParenPart}
            {stringPart && (
              <span
                className={isSoftwareValid ? "text-primary transition-colors duration-150" : "text-[#c4c8cf]"}
                id="yellowTypedText"
              >
                {stringPart}
              </span>
            )}
            {suffixPart}
            <span
              aria-hidden="true"
              className={`inline-block h-[1.05em] translate-y-[0.14em] border-l-2 border-primary max-[800px]:border-l ${currentText.length === 0 || isFinished ? "animate-[cursorBlink_1s_infinite]" : ""
                }`}
            />
          </span>
        </div>
      </div>
    </div>
  );
}

import { useLayoutEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent, ReactNode } from "react";
import { useSitePreferences } from "../sitePreferences";

interface CardCarouselProps {
  id: string;
  label: string;
  cards: ReactNode[];
}

export function CardCarousel({ id, label, cards }: CardCarouselProps) {
  const { locale } = useSitePreferences();
  const isFinnish = locale === "fi";
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewportHeight, setViewportHeight] = useState<number>();
  const activeCardRef = useRef<HTMLElement | null>(null);
  const pointerStart = useRef<{ id: number; x: number; y: number } | null>(null);
  const cardWidthPercent = 100 / cards.length;
  const trackId = `${id}CardTrack`;

  useLayoutEffect(() => {
    const activeCard = activeCardRef.current;
    if (!activeCard) {
      return;
    }

    const updateHeight = () => {
      setViewportHeight(activeCard.getBoundingClientRect().height);
    };

    updateHeight();
    const resizeObserver = new ResizeObserver(updateHeight);
    resizeObserver.observe(activeCard);
    return () => resizeObserver.disconnect();
  }, [activeIndex]);

  function moveToCard(index: number) {
    if (index < 0 || index >= cards.length) {
      return;
    }
    setActiveIndex(index);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveToCard(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      moveToCard(activeIndex + 1);
    }
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) {
      return;
    }
    pointerStart.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
    };
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    const start = pointerStart.current;
    if (!start || event.pointerId !== start.id) {
      return;
    }

    const distanceX = event.clientX - start.x;
    const distanceY = event.clientY - start.y;
    pointerStart.current = null;
    if (Math.abs(distanceX) < 50 || Math.abs(distanceX) <= Math.abs(distanceY) * 1.2) {
      return;
    }

    moveToCard(activeIndex + (distanceX < 0 ? 1 : -1));
  }

  function handlePointerCancel(event: PointerEvent<HTMLDivElement>) {
    if (pointerStart.current?.id === event.pointerId) {
      pointerStart.current = null;
    }
  }

  return (
    <div
      className="mt-6 w-(--contentWidth) max-w-full"
      id={id}
      role="region"
      aria-roledescription={isFinnish ? "karuselli" : "carousel"}
      aria-label={label}
    >
      <div
        className="relative mb-[.3em] flex flex-col items-center justify-center gap-[.35em]"
        role="group"
        aria-label={isFinnish ? "Korttien selaus" : "Card navigation"}
      >
        <div className="flex justify-center gap-[.5em]">
          <button
            className="grid size-[3em] cursor-pointer place-items-center rounded-[10px] border border-(--border-subtle) bg-surface text-primary transition-[background-color,box-shadow,opacity,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-(--primary) disabled:cursor-default disabled:opacity-35 motion-reduce:transition-none [@media(min-width:801px)_and_(hover:hover)_and_(pointer:fine)]:enabled:hover:border-primary/50 [@media(min-width:801px)_and_(hover:hover)_and_(pointer:fine)]:enabled:hover:bg-primary/8"
            type="button"
            aria-label={isFinnish ? "Edellinen kortti" : "Previous card"}
            aria-controls={trackId}
            aria-disabled={activeIndex === 0}
            disabled={activeIndex === 0}
            onClick={() => moveToCard(activeIndex - 1)}
          >
            <span className="material-symbols-outlined font-normal leading-none font-['Material_Symbols_Outlined'] text-[1.8em] font-features-['liga'] [-webkit-font-feature-settings:'liga']" aria-hidden="true">
              chevron_backward
            </span>
          </button>
          <button
            className="grid size-[3em] cursor-pointer place-items-center rounded-[10px] border border-(--border-subtle) bg-surface text-primary transition-[background-color,box-shadow,opacity,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-(--primary) disabled:cursor-default disabled:opacity-35 motion-reduce:transition-none [@media(min-width:801px)_and_(hover:hover)_and_(pointer:fine)]:enabled:hover:border-primary/50 [@media(min-width:801px)_and_(hover:hover)_and_(pointer:fine)]:enabled:hover:bg-primary/8"
            type="button"
            aria-label={isFinnish ? "Seuraava kortti" : "Next card"}
            aria-controls={trackId}
            aria-disabled={activeIndex === cards.length - 1}
            disabled={activeIndex === cards.length - 1}
            onClick={() => moveToCard(activeIndex + 1)}
          >
            <span className="material-symbols-outlined font-normal leading-none font-['Material_Symbols_Outlined'] text-[1.8em] font-features-['liga'] [-webkit-font-feature-settings:'liga']" aria-hidden="true">
              chevron_forward
            </span>
          </button>
        </div>
        <div
          className="flex items-center justify-center gap-2"
          role="group"
          aria-label={isFinnish ? "Valitse kortti" : "Choose a card"}
        >
          {cards.map((_, index) => (
            <button
              className="grid h-6 w-7 cursor-pointer place-items-center border-0 bg-transparent p-0 before:block before:h-[.45rem] before:w-full before:rounded-full before:bg-[color-mix(in_srgb,var(--text-muted)_35%,transparent)] before:transition-[background-color,box-shadow] before:duration-200 before:content-[''] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--primary) aria-current:before:bg-(--primary) aria-current:before:shadow-[0_0_10px_rgba(255,215,0,.35)] motion-reduce:before:transition-none"
              key={index}
              type="button"
              aria-label={
                isFinnish
                  ? `Näytä kortti ${index + 1}`
                  : `Show card ${index + 1}`
              }
              aria-current={index === activeIndex ? "true" : undefined}
              aria-controls={trackId}
              onClick={() => moveToCard(index)}
            />
          ))}
        </div>
        <span className="sr-only" aria-live="polite">
          {activeIndex + 1} / {cards.length}
        </span>
      </div>
      <div
        className="w-full touch-pan-y overflow-hidden rounded-[18px] border border-(--border-subtle) bg-surface shadow-[0_18px_42px_-20px_rgba(0,0,0,.72),0_0_24px_rgba(255,215,0,.025)] transition-[height] duration-450 ease-in-out focus-visible:outline-2 focus-visible:outline-offset-[5px] focus-visible:outline-(--primary) motion-reduce:transition-none"
        tabIndex={0}
        aria-label={
          isFinnish
            ? "Selaa kortteja nuolinäppäimillä tai pyyhkäisemällä."
            : "Use the arrow keys or swipe to browse the cards."
        }
        style={viewportHeight ? { height: `${viewportHeight}px` } : undefined}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      >
        <div
          className="flex items-start transition-transform duration-450 ease-in-out will-change-transform motion-reduce:transition-none"
          id={trackId}
          style={{
            width: `${cards.length * 100}%`,
            transform: `translateX(-${activeIndex * cardWidthPercent}%)`,
          }}
        >
          {cards.map((card, index) => (
            <article
              className="sectionContainer m-0 flex-[0_0_100%] border-transparent! py-[1.3em] shadow-none! [&>p:last-child]:mb-0"
              key={index}
              ref={index === activeIndex ? activeCardRef : undefined}
              aria-roledescription="slide"
              aria-label={
                isFinnish ? `${index + 1} / ${cards.length}` : `${index + 1} of ${cards.length}`
              }
              aria-hidden={index !== activeIndex}
              style={{ flexBasis: `${cardWidthPercent}%` }}
            >
              {card}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

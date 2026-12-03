import { ChevronLeft, ChevronRight, ImageOff, Trophy } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  CPI_2026_ADMITTED_STUDENTS,
  CPI_2026_RESULT_IMAGES,
} from "../data/landingConfig";

const AUTOPLAY_INTERVAL_MS = 8_000;
const SWIPE_THRESHOLD_PX = 45;

function ResultsCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [failedImages, setFailedImages] = useState<Set<number>>(() => new Set());

  const slideCount = CPI_2026_RESULT_IMAGES.length;
  const activeImage = CPI_2026_RESULT_IMAGES[activeIndex];

  const goToSlide = useCallback(
    (index: number) => {
      setActiveIndex((index + slideCount) % slideCount);
    },
    [slideCount],
  );

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel || typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      setIsVisible(true);
      return;
    }

    const loadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 },
    );

    loadObserver.observe(carousel);
    visibilityObserver.observe(carousel);

    return () => {
      loadObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const updatePageVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", updatePageVisibility);
    return () => document.removeEventListener("visibilitychange", updatePageVisibility);
  }, []);

  useEffect(() => {
    if (!shouldLoad) return;
    const nextIndex = (activeIndex + 1) % slideCount;
    const nextImage = new Image();
    nextImage.src = CPI_2026_RESULT_IMAGES[nextIndex].url;
    return () => {
      nextImage.src = "";
    };
  }, [activeIndex, shouldLoad, slideCount]);

  useEffect(() => {
    if (
      !shouldLoad ||
      !isVisible ||
      isInteracting ||
      prefersReducedMotion ||
      !pageVisible
    ) {
      return;
    }

    const timer = window.setTimeout(
      () => goToSlide(activeIndex + 1),
      AUTOPLAY_INTERVAL_MS,
    );
    return () => window.clearTimeout(timer);
  }, [activeIndex, goToSlide, isInteracting, isVisible, pageVisible, prefersReducedMotion, shouldLoad]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
    setIsInteracting(true);
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    const endX = event.changedTouches[0]?.clientX;
    touchStartX.current = null;

    if (startX !== null && endX !== undefined) {
      const distance = endX - startX;
      if (Math.abs(distance) >= SWIPE_THRESHOLD_PX) {
        goToSlide(activeIndex + (distance < 0 ? 1 : -1));
      }
    }
    setIsInteracting(false);
  };

  const markImageAsFailed = () => {
    setFailedImages((current) => new Set(current).add(activeIndex));
  };

  return (
    <div
      ref={carouselRef}
      className="mx-auto w-full max-w-md"
      role="region"
      aria-roledescription="carrusel"
      aria-label="Fotografías de ingresantes CPI 2026"
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => setIsInteracting(false)}
      onFocusCapture={() => setIsInteracting(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsInteracting(false);
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={() => {
        touchStartX.current = null;
        setIsInteracting(false);
      }}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[var(--border)] bg-slate-100 shadow-[0_18px_45px_-30px_rgba(15,23,42,0.5)]">
        {shouldLoad && !failedImages.has(activeIndex) ? (
          <img
            key={activeImage.id}
            src={activeImage.url}
            alt={activeImage.alt}
            width="800"
            height="1000"
            loading="lazy"
            decoding="async"
            draggable="false"
            onError={markImageAsFailed}
            className="carousel-image-enter h-full w-full select-none object-contain"
          />
        ) : shouldLoad ? (
          <div className="flex h-full flex-col items-center justify-center p-8 text-center text-[var(--muted)]">
            <ImageOff className="h-8 w-8" aria-hidden="true" />
            <p className="mt-3 text-sm font-medium">No pudimos cargar esta fotografía.</p>
          </div>
        ) : (
          <div className="h-full w-full" aria-hidden="true" />
        )}

        <button
          type="button"
          onClick={() => goToSlide(activeIndex - 1)}
          className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-white/90 text-[var(--ink)] shadow-sm backdrop-blur-sm transition-colors hover:bg-white"
          aria-label="Ver fotografía anterior"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => goToSlide(activeIndex + 1)}
          className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-white/90 text-[var(--ink)] shadow-sm backdrop-blur-sm transition-colors hover:bg-white"
          aria-label="Ver fotografía siguiente"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-4 min-h-5 text-center text-sm font-medium text-[var(--text)]" aria-live="polite">
        {activeImage.verifiedStudentName ?? "Ingresantes AnatoPlus · CPI 2026"}
      </div>

      <div className="mt-2 flex items-center justify-center" aria-label="Seleccionar fotografía">
        {CPI_2026_RESULT_IMAGES.map((image, index) => (
          <button
            key={image.id}
            type="button"
            onClick={() => goToSlide(index)}
            className="inline-flex h-10 w-8 items-center justify-center"
            aria-label={`Ir a la fotografía ${index + 1}`}
            aria-current={index === activeIndex ? "true" : undefined}
          >
            <span
              className={`block h-2 rounded-full transition-[width,background-color] ${
                index === activeIndex
                  ? "w-5 bg-[var(--brand-gold-dark)]"
                  : "w-2 bg-slate-300"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export function CpiResultsSection() {
  return (
    <section
      id="historias"
      className="border-t border-[var(--border)] bg-[var(--background)] py-16 sm:py-20"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <p className="text-xs font-bold tracking-[0.14em] text-[var(--brand-gold-dark)]">
            RESULTADOS · CPI 2026
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
            Su esfuerzo. Sus logros. Nuestro orgullo.
          </h2>

          <div className="mt-6 border-l-4 border-[var(--brand-gold)] pl-4">
            <div className="flex items-start gap-2 text-[var(--ink)]">
              <Trophy className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-gold-dark)]" aria-hidden="true" />
              <p className="font-bold">N.º 1 — El primer puesto se preparó con AnatoPlus.</p>
            </div>
            <p className="mt-2 font-semibold text-[var(--ink)]">
              8 alumnos entre los primeros 30 puestos.
            </p>
          </div>

          <p className="mt-6 text-base leading-relaxed text-[var(--text)]">
            En el CPI 2026, ocho de nuestros alumnos lograron ingresar a Medicina ubicándose entre
            los primeros 30 puestos, incluyendo el primer lugar. Celebramos su esfuerzo y
            dedicación, y nos enorgullece haber formado parte de su preparación.
          </p>

          <div className="mt-7 border-t border-[var(--border)] pt-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--ink)]">
              Alumnos admitidos
            </h3>
            <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {CPI_2026_ADMITTED_STUDENTS.map((student) => (
                <li key={student.rank} className="text-sm leading-snug text-[var(--text)]">
                  <span className="font-bold text-[var(--brand-gold-dark)]">Puesto {student.rank}</span>
                  <span aria-hidden="true"> — </span>
                  <span>{student.fullName}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ResultsCarousel />
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}

function SubstackEmbed() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const existing = containerRef.current.querySelector("script");
    if (existing) existing.remove();

    const script = document.createElement("script");
    script.src = "https://substack.com/embedjs/embed.js";
    script.async = true;
    script.charset = "utf-8";
    containerRef.current.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return (
    <div ref={containerRef}>
      <div className="substack-post-embed">
        <p lang="en">How to come home by Yasmin</p>
        <p>A welcome from Yasmin and why you&apos;re here</p>
        <a
          data-post-link
          href="https://wavekind.substack.com/p/how-to-come-home"
        >
          Read on Substack
        </a>
      </div>
    </div>
  );
}

const SLIDES = [
  { id: "how-to-come-home", type: "substack" as const },
  { id: "coming-soon", type: "placeholder" as const },
];

export default function JournalPage() {
  const heroRef = useReveal();
  const carouselRef = useReveal();
  const linktreeRef = useReveal();
  const [current, setCurrent] = useState(0);
  const [height, setHeight] = useState<number | undefined>(undefined);
  const slidesRef = useRef<(HTMLDivElement | null)[]>([]);
  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = slidesRef.current[current];
    if (!el) return;
    const update = () => setHeight(el.scrollHeight);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [current]);

  const scrollToCarousel = useCallback(() => {
    viewportRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const goTo = useCallback(
    (index: number) => {
      setCurrent(index);
      scrollToCarousel();
    },
    [scrollToCarousel]
  );

  const prev = useCallback(() => {
    setCurrent((c) => (c === 0 ? SLIDES.length - 1 : c - 1));
    scrollToCarousel();
  }, [scrollToCarousel]);

  const next = useCallback(() => {
    setCurrent((c) => (c === SLIDES.length - 1 ? 0 : c + 1));
    scrollToCarousel();
  }, [scrollToCarousel]);

  return (
    <>
      <Nav />

      <main className="bg-cream min-h-screen">
        {/* Hero */}
        <section className="pt-32 pb-10 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
          <div
            ref={heroRef}
            style={{
              opacity: 0,
              transform: "translateY(30px)",
              transition: "opacity 0.9s ease, transform 0.9s ease",
            }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-8 h-px bg-sage" />
              <span className="section-label">Journal</span>
            </div>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-charcoal">
              The Wavekind <em className="text-sage not-italic">Journal</em>
            </h1>
            <p className="mt-4 text-stone font-light leading-relaxed max-w-lg">
              Words on breath, body, and becoming. Reflections from our practice
              and community.
            </p>
          </div>
        </section>

        {/* Carousel */}
        <section className="py-8 px-6 md:px-12 lg:px-24">
          <div className="max-w-2xl mx-auto">
            <div
              ref={carouselRef}
              style={{
                opacity: 0,
                transform: "translateY(30px)",
                transition: "opacity 0.8s ease, transform 0.8s ease",
              }}
            >
              <div
                ref={viewportRef}
                className="relative overflow-hidden transition-[height] duration-500 ease-in-out scroll-mt-28"
                style={{ height: height ? `${height}px` : "auto" }}
              >
                <div
                  className="flex items-start transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${current * 100}%)` }}
                >
                  {/* Slide 1: Substack embed */}
                  <div className="w-full flex-shrink-0" ref={(el) => { slidesRef.current[0] = el; }}>
                    <div className="border border-stone/10 rounded-2xl overflow-hidden [&_.substack-post-embed]:!mx-auto [&_.substack-post-embed]:!rounded-2xl [&_iframe]:!rounded-2xl">
                      <SubstackEmbed />
                    </div>
                  </div>

                  {/* Slide 2: Coming soon */}
                  <div className="w-full flex-shrink-0" ref={(el) => { slidesRef.current[1] = el; }}>
                    <div className="bg-cream-dark border border-stone/10 rounded-2xl p-6 md:p-10 flex flex-col items-center justify-center min-h-[360px] text-center">
                      <div className="w-12 h-12 border border-stone/20 rounded-full flex items-center justify-center mb-6">
                        <svg
                          className="w-5 h-5 text-stone/40"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 6v6l4 2" />
                          <circle cx="12" cy="12" r="10" />
                        </svg>
                      </div>
                      <h3 className="font-serif text-2xl md:text-3xl font-light text-charcoal mb-3">
                        Coming Soon
                      </h3>
                      <p className="text-stone font-light leading-relaxed max-w-sm">
                        New reflections are on the way. Subscribe to our Substack
                        to be the first to read them.
                      </p>
                      <a
                        href="https://wavekind.substack.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 text-xs tracking-ultra-wide uppercase text-sage hover:text-charcoal transition-colors duration-300 font-mono"
                      >
                        Subscribe on Substack
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-8 mt-8">
                <button
                  onClick={prev}
                  aria-label="Previous article"
                  className="w-10 h-10 border border-stone/20 flex items-center justify-center text-stone hover:text-charcoal hover:border-charcoal transition-all duration-300"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                </button>

                <div className="flex items-center gap-3">
                  {SLIDES.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => goTo(i)}
                      aria-label={`Go to slide ${i + 1}`}
                      className={`h-px transition-all duration-500 ${
                        i === current
                          ? "w-8 bg-charcoal"
                          : "w-4 bg-stone/30 hover:bg-stone/60"
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={next}
                  aria-label="Next article"
                  className="w-10 h-10 border border-stone/20 flex items-center justify-center text-stone hover:text-charcoal hover:border-charcoal transition-all duration-300"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              <p className="text-center mt-3 font-mono text-xs text-stone/50 tracking-widest">
                {String(current + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
              </p>
            </div>
          </div>
        </section>

        {/* Linktree */}
        <section className="pt-16 pb-20 px-6 md:px-12 lg:px-24">
          <div className="max-w-7xl mx-auto border-t border-stone/15 pt-12">
            <div
              ref={linktreeRef}
              style={{
                opacity: 0,
                transform: "translateY(30px)",
                transition: "opacity 0.8s ease, transform 0.8s ease",
              }}
              className="text-center"
            >
              <p className="section-label mb-3">Find us everywhere</p>
              <p className="text-stone font-light mb-6 text-sm">
                All our links, resources, and ways to connect — in one place.
              </p>
              <a
                href="https://linktr.ee/wavekind"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex"
              >
                Visit our Linktree
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

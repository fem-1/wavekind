"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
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

const revealStyle = {
  opacity: 0 as number,
  transform: "translateY(30px)",
  transition: "opacity 0.9s ease, transform 0.9s ease",
};

const benefits = [
  {
    title: "Stress Reduction",
    description:
      "Evidence-based breathing techniques that activate the parasympathetic nervous system, reducing cortisol levels and promoting calm across your team.",
  },
  {
    title: "Focus & Clarity",
    description:
      "Breathwork practices designed to sharpen mental focus, improve decision-making, and help your team navigate demanding workloads with greater ease.",
  },
  {
    title: "Team Connection",
    description:
      "Shared breathing experiences create a unique bond between colleagues — building trust, empathy, and authentic communication beyond the usual team-building.",
  },
  {
    title: "Resilience Building",
    description:
      "Equip your team with practical tools they can use anywhere — before a presentation, during a difficult conversation, or at the end of a long day.",
  },
];

const formats = [
  {
    id: "01",
    title: "Workshop",
    duration: "60–90 min",
    description:
      "A standalone session perfect for team away-days, wellness weeks, or as an introduction to breathwork. Includes theory, guided practice, and a take-home toolkit.",
  },
  {
    id: "02",
    title: "Series Programme",
    duration: "4–8 weeks",
    description:
      "A structured programme of weekly sessions that builds progressively, allowing your team to develop a sustainable practice and experience deeper benefits over time.",
  },
  {
    id: "03",
    title: "Ongoing Wellbeing",
    duration: "Monthly",
    description:
      "Regular monthly sessions embedded into your workplace calendar. A consistent touchpoint for your team to reset, reconnect, and recharge together.",
  },
];

export default function WorkplaceWellbeingPage() {
  const heroRef = useReveal();
  const introRef = useReveal();
  const benefitsHeaderRef = useReveal();
  const benefitsRef = useReveal();
  const imageBreakRef = useReveal();
  const formatsHeaderRef = useReveal();
  const formatsRef = useReveal();
  const processRef = useReveal();
  const ctaRef = useReveal();

  return (
    <>
      <Nav />

      <main className="bg-cream min-h-screen">
        {/* ── Hero ──────────────────────────────────────────── */}
        <section className="pt-36 pb-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
          <div ref={heroRef} style={revealStyle}>
            <div className="flex items-center gap-4 mb-12">
              <div className="w-8 h-px bg-sage" />
              <span className="section-label">Workplace Wellbeing</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-end">
              <div>
                <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light leading-tight text-charcoal mb-6">
                  Breathwork for{" "}
                  <em className="italic text-sage">the workplace.</em>
                </h1>
                <p className="text-stone font-light leading-relaxed text-lg max-w-lg">
                  Bring intentional breathing into your workplace culture.
                  Sessions designed for teams that want to cultivate presence,
                  resilience, and authentic connection at work.
                </p>
                <div className="mt-10 flex flex-col sm:flex-row gap-4">
                  <Link href="/about/get-in-touch" className="btn-primary">
                    Enquire now
                    <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M1 6H11M6 1L11 6L6 11"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>
              </div>

              {/* Hero image placeholder */}
              <div className="relative aspect-[4/3] bg-cream-dark border border-stone/10 flex items-center justify-center">
                <span className="section-label text-stone/30">Image</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Divider ───────────────────────────────────────── */}
        <div className="px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
          <div className="w-full h-px bg-stone/15" />
        </div>

        {/* ── Intro / Why Breathwork ────────────────────────── */}
        <section className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
          <div ref={introRef} style={revealStyle}>
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-16 lg:gap-24 items-center">
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-8 h-px bg-sage" />
                  <span className="section-label">Why breathwork at work?</span>
                </div>
                <h2 className="font-serif text-3xl md:text-4xl font-light leading-snug text-charcoal mb-6">
                  The most powerful tool your team already has —{" "}
                  <em className="italic text-sage">their breath.</em>
                </h2>
                <p className="text-stone font-light leading-relaxed mb-4">
                  In a world of constant stimulation, burnout, and
                  disconnection, breathwork offers something radical: a pause.
                  A few minutes of intentional breathing can shift your team
                  from reactive to responsive, from stressed to centred.
                </p>
                <p className="text-stone font-light leading-relaxed">
                  Our workplace sessions are designed for real people with
                  real schedules — no prior experience needed, no special
                  equipment, just a willingness to breathe.
                </p>
              </div>

              {/* Image placeholder */}
              <div className="relative aspect-[4/3] bg-cream-dark border border-stone/10 flex items-center justify-center">
                <span className="section-label text-stone/30">Image</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Benefits ──────────────────────────────────────── */}
        <section className="py-24 px-6 md:px-12 lg:px-24 bg-charcoal text-cream">
          <div className="max-w-7xl mx-auto">
            <div ref={benefitsHeaderRef} style={revealStyle}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-8 h-px bg-sage" />
                <span className="section-label text-stone-light/60">
                  The benefits
                </span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-light leading-tight text-cream mb-16">
                What breathwork brings{" "}
                <em className="text-sage">to your team.</em>
              </h2>
            </div>

            <div
              ref={benefitsRef}
              style={{
                ...revealStyle,
                transitionDelay: "0.15s",
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-cream/10">
                {benefits.map((benefit, i) => (
                  <div
                    key={i}
                    className="bg-charcoal p-10 md:p-12 group"
                  >
                    <span className="font-mono text-xs text-stone-light/30 mb-4 block">
                      0{i + 1}
                    </span>
                    <h3 className="font-serif text-xl md:text-2xl font-light text-cream mb-4">
                      {benefit.title}
                    </h3>
                    <p className="text-stone-light/60 font-light text-sm leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Full-width image break ────────────────────────── */}
        <section className="py-0">
          <div
            ref={imageBreakRef}
            style={revealStyle}
            className="relative aspect-[21/9] bg-cream-dark border-y border-stone/10 flex items-center justify-center"
          >
            <span className="section-label text-stone/30">Full-width image</span>
          </div>
        </section>

        {/* ── Session Formats ───────────────────────────────── */}
        <section className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
          <div ref={formatsHeaderRef} style={revealStyle}>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-px bg-sage" />
              <span className="section-label">How it works</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-light leading-snug text-charcoal mb-16">
              Flexible formats,{" "}
              <em className="italic text-sage">tailored to you.</em>
            </h2>
          </div>

          <div ref={formatsRef} style={{ ...revealStyle, transitionDelay: "0.15s" }}>
            <div className="divide-y divide-stone/15">
              {formats.map((format) => (
                <div
                  key={format.id}
                  className="py-10 grid grid-cols-1 md:grid-cols-[auto_1fr] gap-6 md:gap-16 items-start"
                >
                  <div className="flex md:flex-col gap-4 md:gap-2 items-center md:items-start">
                    <span className="font-mono text-xs text-stone/40">
                      {format.id}
                    </span>
                    <span className="text-xs tracking-widest uppercase text-stone/60 font-mono">
                      {format.duration}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl md:text-3xl font-light text-charcoal mb-4">
                      {format.title}
                    </h3>
                    <p className="text-stone font-light text-sm leading-relaxed max-w-xl">
                      {format.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Process ───────────────────────────────────────── */}
        <section className="py-24 px-6 md:px-12 lg:px-24 bg-cream-dark">
          <div className="max-w-7xl mx-auto">
            <div ref={processRef} style={revealStyle}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-8 h-px bg-sage" />
                <span className="section-label">The process</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-light leading-snug text-charcoal mb-16">
                Getting started is{" "}
                <em className="italic text-sage">simple.</em>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {[
                  {
                    step: "01",
                    title: "Discovery Call",
                    description:
                      "We start with a conversation to understand your team, your goals, and what you're looking for. No commitments — just a chat.",
                  },
                  {
                    step: "02",
                    title: "Tailored Proposal",
                    description:
                      "Based on our conversation, we create a bespoke programme that fits your team's needs, schedule, and budget.",
                  },
                  {
                    step: "03",
                    title: "Breathe Together",
                    description:
                      "We come to you — in your office, offsite, or online — and guide your team through a transformative experience.",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex flex-col gap-4">
                    <span className="font-mono text-xs text-sage">
                      {item.step}
                    </span>
                    <h3 className="font-serif text-xl font-light text-charcoal">
                      {item.title}
                    </h3>
                    <p className="text-stone font-light text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ───────────────────────────────────────────── */}
        <section className="py-24 md:py-36 px-6 md:px-12 lg:px-24 bg-cream">
          <div className="max-w-7xl mx-auto">
            <div
              ref={ctaRef}
              style={revealStyle}
              className="relative bg-charcoal text-cream px-8 md:px-20 py-16 md:py-24 overflow-hidden"
            >
              <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full border border-cream/5" />
              <div className="absolute -left-16 -bottom-16 w-64 h-64 rounded-full bg-sage/5" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-8 h-px bg-sage" />
                    <span className="section-label text-stone-light/50">
                      Ready to begin?
                    </span>
                  </div>
                  <h2 className="font-serif text-4xl md:text-5xl font-light leading-tight">
                    Bring breathwork
                    <br />
                    <em className="text-sage">to your team.</em>
                  </h2>
                </div>

                <div className="flex flex-col gap-8">
                  <p className="text-stone-light/60 font-light leading-relaxed">
                    Every workplace is different. Get in touch and we&apos;ll
                    design something that works for yours — no experience
                    necessary, no awkward trust falls.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      href="/about/get-in-touch"
                      className="inline-flex items-center gap-3 bg-cream text-charcoal px-8 py-4 text-xs tracking-widest uppercase hover:bg-cream-dark transition-colors duration-300"
                    >
                      Get in touch
                      <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
                        <path
                          d="M1 6H11M6 1L11 6L6 11"
                          stroke="currentColor"
                          strokeWidth="1.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Link>
                    <Link
                      href="https://calendly.com/wavekind"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 border border-cream/20 text-cream px-8 py-4 text-xs tracking-widest uppercase hover:border-cream/50 transition-colors duration-300"
                    >
                      Book a call
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

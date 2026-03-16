import { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  Clock3,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  Quote,
  Shield,
  X,
} from "lucide-react";

import { SectionHeading } from "@/components/site/section-heading";
import { TryItOut } from "@/components/site/try-it-out";
import ShaderBackground from "@/components/ui/shader-background";

const navItems = [
  { label: "Who we are", href: "#who-we-are" },
  { label: "What we do", href: "#what-we-do" },
  { label: "What our clients say", href: "#what-our-clients-say" },
  { label: "Try it out", href: "#try-it-out" },
  { label: "Contact us", href: "#contact-us" },
];

const heroWords = ["by", "for"] as const;

const principles = [
  {
    title: "Veterinary domain expertise",
    copy: "The service is shaped around the language, risk factors, and edge cases that matter in veterinary emergency conversations.",
  },
  {
    title: "Custom-built AI model",
    copy: "This is not a generic assistant with a veterinary wrapper. The model is designed specifically to screen out-of-hours cases and assess urgency for vets.",
  },
  {
    title: "Safe escalation",
    copy: "Urgent cases are surfaced quickly, with structured handoff notes so the on-call team sees the concern, context, and screening answers immediately.",
  },
];

const services = [
  {
    title: "Out-of-hours emergency screening",
    copy: "Answer overnight and weekend calls with a service built to assess urgency, gather the right facts, and move genuine emergencies forward quickly.",
    bullets: [
      "Collects presenting complaint and key risk markers",
      "Directs urgent cases to the vet where appropriate",
      "Creates structured summaries for the on-call team",
    ],
    icon: Phone,
  },
  {
    title: "Veterinary-specific assessment logic",
    copy: "Screening flows are designed around veterinary realities, from breathing changes and toxin exposure to post-op concerns and worsening symptoms.",
    bullets: [
      "Practice-specific emergency thresholds",
      "Consistent questioning across species and scenarios",
      "Owner, pet, and symptom context captured cleanly",
    ],
    icon: MessageSquare,
  },
  {
    title: "A calmer overnight handoff",
    copy: "Your clinicians get the picture before they pick up: what happened, when it started, what red flags were present, and how urgent the case appears.",
    bullets: [
      "Clear, clinician-ready call summaries",
      "Faster escalation when urgency is high",
      "Better consistency across overnight enquiries",
    ],
    icon: Shield,
  },
];

const testimonials = [
  {
    quote:
      "It gave us a far more consistent way to handle overnight emergency calls. Owners still felt reassured, and our on-call vet got the important details before calling back.",
    name: "Practice Manager",
    business: "Small animal clinic, Bristol",
  },
  {
    quote:
      "What impressed us most was the quality of the assessment. It is not just answering calls, it is screening properly and handing over something useful.",
    name: "Lead Veterinary Nurse",
    business: "Referral centre, Leeds",
  },
  {
    quote:
      "Generic voice bots were nowhere near specific enough for us. This felt built for veterinary out-of-hours work from the start.",
    name: "Clinic Director",
    business: "Independent practice group, Surrey",
  },
];

const contactWays = [
  {
    title: "Book an out-of-hours walkthrough",
    detail: "hello@vetva.co.uk",
    href: "mailto:hello@vetva.co.uk?subject=VetVA%20walkthrough%20request",
    icon: Mail,
  },
  {
    title: "Talk it through",
    detail: "+44 (0)20 7123 4567",
    href: "tel:+442071234567",
    icon: Phone,
  },
  {
    title: "Working with clinics across",
    detail: "UK-wide, remote-first delivery",
    href: "#contact-us",
    icon: MapPin,
  },
];

function App() {
  const [showSiteChrome, setShowSiteChrome] = useState(false);
  const [heroWordIndex, setHeroWordIndex] = useState(0);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    const syncSiteChrome = () => {
      setShowSiteChrome(window.scrollY > window.innerHeight * 0.55);
    };

    syncSiteChrome();
    window.addEventListener("scroll", syncSiteChrome, { passive: true });
    window.addEventListener("resize", syncSiteChrome);

    return () => {
      window.removeEventListener("scroll", syncSiteChrome);
      window.removeEventListener("resize", syncSiteChrome);
    };
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (mediaQuery.matches) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setHeroWordIndex((currentIndex) => (currentIndex + 1) % heroWords.length);
    }, 2200);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    if (!showSiteChrome) {
      setMobileNavOpen(false);
    }
  }, [showSiteChrome]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileNavOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="bg-paper text-ink">
      <header
        className={[
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          showSiteChrome
            ? "translate-y-0 opacity-100"
            : "-translate-y-6 pointer-events-none opacity-0",
        ].join(" ")}
      >
        <div className="mx-auto mt-4 w-[min(1120px,calc(100%-1.5rem))]">
          <div className="flex items-center justify-between gap-4 rounded-full border border-white/15 bg-midnight/65 px-5 py-3 text-white shadow-glow backdrop-blur-xl md:px-7">
            <a href="#top" className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-sm font-bold tracking-[0.2em] text-bronze">
                VV
              </span>
              <span className="font-display text-base tracking-[0.18em] text-white/90 uppercase">
                VetVA
              </span>
            </a>

            <nav className="hidden flex-1 items-center justify-center gap-2 text-sm text-white/72 md:flex">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-3 py-2 transition hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href="#contact-us"
                className="hidden items-center gap-2 rounded-full bg-bronze px-4 py-2.5 text-sm font-semibold text-midnight transition hover:bg-[#f2c297] md:inline-flex"
              >
                Book a demo
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                aria-expanded={mobileNavOpen}
                aria-controls="mobile-nav"
                aria-label={mobileNavOpen ? "Close navigation menu" : "Open navigation menu"}
                onClick={() => setMobileNavOpen((current) => !current)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/8 text-white transition hover:bg-white/14 md:hidden"
              >
                {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <div
            id="mobile-nav"
            className={[
              "overflow-hidden rounded-[28px] border border-white/15 bg-midnight/90 shadow-glow backdrop-blur-xl transition-all duration-300 md:hidden",
              mobileNavOpen
                ? "mt-3 max-h-[420px] opacity-100"
                : "pointer-events-none mt-0 max-h-0 opacity-0",
            ].join(" ")}
          >
            <nav className="flex flex-col gap-1 p-3 text-sm text-white/80">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileNavOpen(false)}
                  className="rounded-2xl px-4 py-3 transition hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact-us"
                onClick={() => setMobileNavOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-bronze px-4 py-3 text-sm font-semibold text-midnight transition hover:bg-[#f2c297]"
              >
                Book a demo
                <ArrowRight className="h-4 w-4" />
              </a>
            </nav>
          </div>
        </div>
      </header>

      <main>
        <section
          id="top"
          className="section-anchor relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-midnight px-6 text-white"
        >
          <ShaderBackground />
          <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center text-center">
            <h1
              className="max-w-4xl animate-fade-up font-display text-5xl leading-[1.02] text-white drop-shadow-[0_20px_60px_rgba(5,8,20,0.45)] md:text-7xl xl:text-8xl"
              style={{ animationDelay: "160ms" }}
            >
              <span className="sr-only">Voice Agents by Vets, for Vets</span>
              <span
                aria-hidden="true"
                className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2"
              >
                <span>Voice Agents</span>
                <span className="relative inline-flex items-center justify-center text-bronze">
                  <span className="invisible">for</span>
                  {heroWords.map((word, index) => (
                    <span
                      key={word}
                      className={[
                        "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-500",
                        heroWordIndex === index
                          ? "opacity-100 blur-0"
                          : "pointer-events-none opacity-0 blur-sm",
                      ].join(" ")}
                    >
                      {word}
                    </span>
                  ))}
                </span>
                <span>Vets</span>
              </span>
            </h1>
          </div>
        </section>

        <div className="relative z-10 bg-paper">
          <section
            id="who-we-are"
            className="section-anchor relative overflow-hidden px-6 py-24"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(242,194,151,0.18),transparent_30%),linear-gradient(180deg,#f7f1e8_0%,#efe5d7_100%)]" />
            <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div>
                <SectionHeading
                  eyebrow="Who we are"
                  title="No two practices are the same, so every out-of-hours workflow is tailored to yours."
                  copy="Some cases may be directed to the vet as quickly and efficiently as possible. Others may need further details taken first in order to assess just how urgent the case really is."
                />
                <p className="mt-8 max-w-2xl text-lg leading-8 text-ink/72">
                  That is why VetVA is shaped around your own on-call setup,
                  protocols, and escalation preferences. The service is designed
                  to handle calls in the way your practice wants them handled,
                  rather than forcing every clinic into the same model.
                </p>
                <div className="mt-10 grid gap-4 md:grid-cols-3">
                  {principles.map((principle) => (
                    <article
                      key={principle.title}
                      className="rounded-[28px] border border-ink/10 bg-white/75 p-5 shadow-panel"
                    >
                      <h3 className="font-display text-xl text-ink">
                        {principle.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-ink/68">
                        {principle.copy}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="relative min-h-[520px]">
                <div className="absolute inset-x-10 top-0 h-[320px] rounded-[36px] border border-white/60 bg-white/30 shadow-panel backdrop-blur-sm" />
                <div
                  className="absolute left-0 top-10 h-[340px] w-[78%] rounded-[36px] bg-cover bg-center shadow-panel"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, rgba(8, 14, 27, 0.05), rgba(8, 14, 27, 0.35)), url('https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=80')",
                  }}
                />
                <div className="animate-float absolute right-0 top-48 w-[54%] rounded-[30px] border border-white/65 bg-white p-6 shadow-panel">
                  <span className="text-xs font-semibold uppercase tracking-[0.28em] text-ink/45">
                    Emergency assessment
                  </span>
                  <p className="mt-4 font-display text-4xl text-ink">97%</p>
                  <p className="mt-2 text-sm leading-7 text-ink/68">
                    of the key screening details captured before a human callback,
                    so on-call teams start with context instead of starting cold.
                  </p>
                </div>
                <div
                  className="absolute bottom-0 right-10 h-[220px] w-[58%] rounded-[32px] border border-white/65 bg-cover bg-center shadow-panel"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, rgba(8, 14, 27, 0.1), rgba(8, 14, 27, 0.3)), url('https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=1200&q=80')",
                  }}
                />
              </div>
            </div>
          </section>

          <section
            id="what-we-do"
            className="section-anchor bg-midnight px-6 py-24 text-white"
          >
            <div className="mx-auto max-w-6xl">
              <SectionHeading
                eyebrow="What we do"
                title="We screen out-of-hours emergencies and assess what happens next."
                copy="Some calls should go direct to the vet quickly. Others need a little more detail first so the case can be assessed properly and handed over with context."
                inverse
              />
              <div className="mt-12 grid gap-6 lg:grid-cols-3">
                {services.map((service) => {
                  const Icon = service.icon;

                  return (
                    <article
                      key={service.title}
                      className="rounded-[30px] border border-white/10 bg-white/5 p-7 transition duration-300 hover:-translate-y-1 hover:bg-white/10"
                    >
                      <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-bronze">
                        <Icon className="h-6 w-6" />
                      </span>
                      <h3 className="mt-6 font-display text-2xl text-white">
                        {service.title}
                      </h3>
                      <p className="mt-4 text-base leading-8 text-white/72">
                        {service.copy}
                      </p>
                      <ul className="mt-6 space-y-3">
                        {service.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-3 text-sm leading-7 text-white/72"
                          >
                            <Check className="mt-1 h-4 w-4 shrink-0 text-bronze" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          <section
            id="what-our-clients-say"
            className="section-anchor px-6 py-24"
          >
            <div className="mx-auto max-w-6xl">
              <SectionHeading
                eyebrow="What our clients say"
                title="Designed to sound reassuring to owners and genuinely useful to on-call teams."
                copy="The value is not just availability. It is better-quality assessment, safer escalation, and a more dependable out-of-hours experience."
              />
              <div className="mt-12 grid gap-6 lg:grid-cols-3">
                {testimonials.map((testimonial) => (
                  <article
                    key={testimonial.name}
                    className="rounded-[30px] border border-ink/10 bg-white p-7 shadow-panel"
                  >
                    <Quote className="h-8 w-8 text-bronze" />
                    <p className="mt-6 text-lg leading-8 text-ink/78">
                      “{testimonial.quote}”
                    </p>
                    <div className="mt-8 border-t border-ink/10 pt-5">
                      <p className="font-display text-xl text-ink">
                        {testimonial.name}
                      </p>
                      <p className="mt-2 text-sm uppercase tracking-[0.2em] text-ink/45">
                        {testimonial.business}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section
            id="try-it-out"
            className="section-anchor bg-[linear-gradient(180deg,#f5efe5_0%,#f9f4ec_100%)] px-6 py-24"
          >
            <div className="mx-auto max-w-6xl">
              <SectionHeading
                eyebrow="Try it out"
                title="Switch between out-of-hours scenarios and see how the screening flow behaves."
                copy="This preview is centered on emergency assessment: the questions asked, the detail captured, and the handoff the on-call team receives."
              />
              <div className="mt-12">
                <TryItOut />
              </div>
            </div>
          </section>

          <section
            id="contact-us"
            className="section-anchor bg-midnight px-6 py-24 text-white"
          >
            <div className="mx-auto grid max-w-6xl gap-8 xl:grid-cols-[0.92fr_1.08fr]">
              <div className="rounded-[32px] border border-white/10 bg-white/6 p-8 shadow-glow">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/45">
                  Contact us
                </p>
                <h2 className="mt-6 font-display text-4xl md:text-5xl">
                  Let’s shape the right out-of-hours screening workflow for your clinic.
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-8 text-white/72">
                  We’ll map the service around your on-call setup, emergency
                  thresholds, and the kinds of overnight enquiries you want the
                  model to screen and assess first.
                </p>

                <div className="mt-10 space-y-4">
                  {contactWays.map((item) => {
                    const Icon = item.icon;

                    return (
                      <a
                        key={item.title}
                        href={item.href}
                        className="flex items-center justify-between gap-4 rounded-[24px] border border-white/10 bg-white/6 px-5 py-4 transition hover:bg-white/10"
                      >
                        <div className="flex items-center gap-4">
                          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-bronze">
                            <Icon className="h-5 w-5" />
                          </span>
                          <div>
                            <p className="text-sm uppercase tracking-[0.24em] text-white/42">
                              {item.title}
                            </p>
                            <p className="mt-2 text-base text-white/84">
                              {item.detail}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="h-5 w-5 text-white/55" />
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-[32px] bg-white p-8 text-ink shadow-panel">
                <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-sand px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-ink/52">
                  <Clock3 className="h-4 w-4 text-bronze" />
                  What the first engagement usually covers
                </span>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    "Your current out-of-hours caseload",
                    "The emergency indicators that must trigger escalation",
                    "How your clinicians want cases assessed",
                    "How handoff notes should reach the on-call team",
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-[24px] border border-ink/10 bg-[linear-gradient(180deg,#fff,#f5efe5)] p-5"
                    >
                      <Check className="h-4 w-4 text-bronze" />
                      <p className="mt-4 text-base leading-7 text-ink/72">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-[28px] bg-ink p-6 text-white">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/45">
                    Suggested next step
                  </p>
                  <p className="mt-4 text-lg leading-8 text-white/78">
                    Share your clinic type, on-call setup, overnight call volume,
                    and the emergency categories you want screened first. We’ll
                    shape a tailored demo around that.
                  </p>
                  <a
                    href="mailto:hello@vetva.co.uk?subject=VetVA%20demo%20request&body=Practice%20type%3A%0ACall%20volume%3A%0ABiggest%20pain%20points%3A"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-bronze px-6 py-3.5 text-sm font-semibold text-midnight transition hover:bg-[#f2c297]"
                  >
                    Start the conversation
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </section>
          
          <footer className="border-t border-ink/8 bg-[#efe5d7] px-6 py-8">
            <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-display text-2xl text-ink">VetVA</p>
                <p className="mt-2 text-sm text-ink/62">
                  Out-of-hours emergency assessment for vets.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-ink/65">
                {navItems.map((item) => (
                  <a key={item.href} href={item.href} className="transition hover:text-ink">
                    {item.label}
                  </a>
                ))}
              </div>
              <p className="text-sm text-ink/55">
                © 2026 VetVA. All rights reserved. Created by norwood.digital
              </p>
            </div>
          </footer>
          </div>
      </main>
    </div>
  );
}

export default App;

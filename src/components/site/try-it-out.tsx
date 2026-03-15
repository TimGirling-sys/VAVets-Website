import { useState } from "react";
import {
  Calendar,
  ChevronRight,
  MessageSquare,
  Phone,
  Sparkles,
} from "lucide-react";

import { cn } from "@/lib/utils";

type Scenario = {
  id: string;
  label: string;
  title: string;
  summary: string;
  outcome: string;
  highlights: string[];
  transcript: Array<{ speaker: string; line: string }>;
  icon: typeof Phone;
};

const scenarios: Scenario[] = [
  {
    id: "breathing",
    label: "Respiratory",
    title: "Screen a breathing concern quickly and calmly.",
    summary:
      "The model gathers the first-line detail that matters out of hours and helps separate a genuine emergency from a call that can safely wait for clinician review.",
    outcome: "Result: faster escalation when risk is high, with cleaner context for the on-call team.",
    highlights: [
      "Checks breathing effort, onset, and progression",
      "Captures species, age, and key symptom context",
      "Flags likely high-risk cases for immediate escalation",
    ],
    transcript: [
      {
        speaker: "Caller",
        line: "My French Bulldog is breathing strangely and it’s getting worse.",
      },
      {
        speaker: "VetVA Agent",
        line: "I’m going to ask a few urgent screening questions so I can assess how quickly your vet team needs to respond.",
      },
      {
        speaker: "Caller",
        line: "Okay.",
      },
      {
        speaker: "VetVA Agent",
        line: "Is he open-mouth breathing, struggling to settle, or showing any blue or pale gums?",
      },
    ],
    icon: Phone,
  },
  {
    id: "toxin",
    label: "Toxin risk",
    title: "Qualify a possible toxin ingestion out of hours.",
    summary:
      "The screening flow captures what may have been ingested, when it happened, and what symptoms are already showing before escalating appropriately.",
    outcome: "Result: less guesswork for clinicians and a clearer sense of urgency from the first callback.",
    highlights: [
      "Captures suspected substance and timing",
      "Checks for vomiting, collapse, tremors, or distress",
      "Prepares a concise emergency handoff summary",
    ],
    transcript: [
      {
        speaker: "Caller",
        line: "I think my dog may have eaten chocolate about twenty minutes ago.",
      },
      {
        speaker: "VetVA Agent",
        line: "Thanks for calling. I’ll capture the key details straight away so your on-call team can assess the urgency properly.",
      },
      {
        speaker: "Caller",
        line: "It was dark chocolate and he’s a small terrier.",
      },
      {
        speaker: "VetVA Agent",
        line: "Understood. Approximately how much was eaten, and is he showing any vomiting, shaking, or restlessness right now?",
      },
    ],
    icon: MessageSquare,
  },
  {
    id: "post-op",
    label: "Post-op",
    title: "Handle an out-of-hours post-operative concern.",
    summary:
      "The model qualifies pain, bleeding, wound changes, eating, and behaviour so the clinical team receives a cleaner overnight picture.",
    outcome: "Result: more consistent post-op screening and safer escalation when recovery looks off-track.",
    highlights: [
      "Captures pain level, wound status, and timeline",
      "Checks for red-flag recovery symptoms",
      "Builds a handoff note clinicians can act on quickly",
    ],
    transcript: [
      {
        speaker: "Caller",
        line: "My cat was spayed today and now she seems very unsettled and keeps licking the wound.",
      },
      {
        speaker: "VetVA Agent",
        line: "I’ll ask a few screening questions to understand whether this needs urgent on-call attention.",
      },
      {
        speaker: "Caller",
        line: "Okay.",
      },
      {
        speaker: "VetVA Agent",
        line: "Are you seeing bleeding, swelling, opening of the wound, or signs that she cannot settle or is in significant pain?",
      },
    ],
    icon: Calendar,
  },
];

export function TryItOut() {
  const [activeScenario, setActiveScenario] = useState(scenarios[0]);
  const ActiveIcon = activeScenario.icon;

  return (
    <div className="grid gap-8 xl:grid-cols-[0.92fr_1.08fr]">
      <div className="space-y-4">
        {scenarios.map((scenario) => {
          const Icon = scenario.icon;
          const isActive = scenario.id === activeScenario.id;

          return (
            <button
              key={scenario.id}
              type="button"
              onClick={() => setActiveScenario(scenario)}
              className={cn(
                "w-full rounded-[28px] border p-5 text-left transition duration-300",
                isActive
                  ? "border-bronze/40 bg-white shadow-panel"
                  : "border-ink/10 bg-white/70 hover:-translate-y-1 hover:border-ink/20 hover:bg-white",
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.28em] text-ink/45">
                    {scenario.label}
                  </span>
                  <h3 className="mt-3 font-display text-2xl text-ink">
                    {scenario.title}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-ink/70">
                    {scenario.summary}
                  </p>
                </div>
                <span
                  className={cn(
                    "inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border",
                    isActive
                      ? "border-bronze/40 bg-bronze/10 text-bronze"
                      : "border-ink/10 bg-sand text-ink/60",
                  )}
                >
                  <Icon className="h-5 w-5" />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-[32px] border border-ink/10 bg-ink p-6 text-white shadow-panel md:p-8">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/50">
              Live sandbox
            </p>
            <h3 className="mt-3 font-display text-3xl">
              {activeScenario.title}
            </h3>
          </div>
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white shadow-glow">
            <ActiveIcon className="h-6 w-6" />
          </span>
        </div>

        <div className="mt-6 rounded-[28px] border border-white/10 bg-white/5 p-5">
          <div className="flex items-center gap-3 text-sm text-white/65">
            <Sparkles className="h-4 w-4 text-bronze" />
            Out-of-hours screening tuned for veterinary emergency qualification
          </div>
          <div className="mt-6 space-y-4">
            {activeScenario.transcript.map((line, index) => (
              <div
                key={`${line.speaker}-${index}`}
                className={cn(
                  "max-w-[85%] rounded-3xl px-4 py-3 text-sm leading-7 md:text-base",
                  line.speaker === "VetVA Agent"
                    ? "ml-auto bg-bronze text-midnight"
                    : "bg-white/10 text-white/88",
                )}
              >
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.24em] opacity-70">
                  {line.speaker}
                </p>
                <p>{line.line}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 rounded-[28px] bg-white px-5 py-5 text-ink md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-ink/45">
              What this flow is screening for
            </p>
            <ul className="mt-4 space-y-3">
              {activeScenario.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-3 text-sm leading-6 text-ink/75">
                  <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-bronze" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[24px] bg-sand p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-ink/45">
              Outcome
            </p>
            <p className="mt-4 text-base leading-7 text-ink/75">
              {activeScenario.outcome}
            </p>
            <a
              href="#contact-us"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-midnight"
            >
              Explore your out-of-hours flow
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

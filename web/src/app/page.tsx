import { ConsultationForm } from "@/components/consultation-form";
import { LeadForm } from "@/components/lead-form";

const trustLogos = [
  "Shopify Plus stores",
  "High-ticket services",
  "Marketplace brands",
  "VC-backed SaaS",
  "Scaling DTC founders",
];

const proofPoints = [
  {
    label: "Average ROAS lift",
    value: "3.6x",
    detail: "Within first 90 days",
  },
  {
    label: "Ad spend under management",
    value: "$18M",
    detail: "Across paid social + search",
  },
  {
    label: "Average CPA reduction",
    value: "41%",
    detail: "From smarter funnel sequencing",
  },
];

const painPoints = [
  "Burning budget on clicks that never convert",
  "Stuck attribution that hides what’s working",
  "Agencies guessing with your money instead of owning outcomes",
];

const differentiators = [
  {
    title: "Performance-first partnership",
    description:
      "We tie fees to the revenue we unlock. If we don’t scale you profitably, you don’t pay the premium.",
  },
  {
    title: "Scientific testing velocity",
    description:
      "AI-enabled creative analysis plus weekly conversion research sprints keep winners in market and losers out fast.",
  },
  {
    title: "Full-funnel accountability",
    description:
      "From ad click to LTV, we align media, landing pages, email, and CRO so every dollar compounds.",
  },
];

const processSteps = [
  {
    title: "Deep-dive audit",
    description:
      "Tracking, audience, funnel, and creative intelligence mapped in the first 10 days.",
  },
  {
    title: "Profit roadmap",
    description:
      "90-day growth plan with forecasted ROAS, budgets, and decisive testing calendar.",
  },
  {
    title: "Scale & optimize",
    description:
      "Weekly experiments, real-time alerts, and shared dashboards keep results transparent.",
  },
  {
    title: "Compound retention",
    description:
      "Lifecycle, remarketing, and LTV strategies to double down on your highest-value segments.",
  },
];

const testimonials = [
  {
    quote:
      "Adcraze tripled our new customer revenue in four months while cutting CAC by 37%. They behave like our in-house growth team.",
    author: "Monica Reid",
    role: "CMO, Lumen Skincare",
  },
  {
    quote:
      "No fluff, just ruthless focus on profitable scale. Their attribution rebuild alone paid for the engagement in 30 days.",
    author: "Daniel Ortiz",
    role: "Founder, CoreStrength Fitness",
  },
];

const faqs = [
  {
    question: "What budgets do you work with?",
    answer:
      "We partner with brands investing $15K–$500K per month across paid social, search, and programmatic. Growth-stage budgets see the fastest impact.",
  },
  {
    question: "How soon can we launch?",
    answer:
      "Our onboarding sprint takes 10 business days. You’ll have the audit, new media plan, and first round of creative testing live by week three.",
  },
  {
    question: "Do you replace or support in-house teams?",
    answer:
      "Both. We plug in as your fractional performance team or as the specialists your in-house marketers lean on for rapid testing and analytics.",
  },
];

const caseStudies = [
  {
    brand: "VoltCycle",
    metric: "5.1x",
    headline: "Scaled paid social while cutting CAC 44%",
    insight:
      "Rebuilt funnel with segmented UGC creative and incremental lift testing tied to post-purchase surveys.",
  },
  {
    brand: "Hearth & Home",
    metric: "+212%",
    headline: "Increased LTV from first-time buyers",
    insight:
      "Unified ads, landing pages, and retention flows to drive repeat purchases within 21 days.",
  },
  {
    brand: "Northwell Clinics",
    metric: "-38%",
    headline: "Reduced CPL while doubling booked consults",
    insight:
      "Search + paid social orchestrated with dynamic landing pages and instant lead routing.",
  },
];

export default function Home() {
  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-[1180px] flex-col gap-20 px-6 pb-24 pt-16 md:px-12 lg:px-16">
      <div className="absolute left-1/2 top-0 -z-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[var(--color-sky)]/20 blur-3xl" />

      <header className="flex flex-col gap-10 lg:flex-row lg:items-center">
        <div className="flex-1 space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-sky)]/30 bg-[var(--color-sky)]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-[color:rgba(255,255,255,0.8)]">
            PERFORMANCE-FIRST ADVERTISING
            <span className="h-2 w-2 rounded-full bg-[var(--color-orange)] shadow-[0_0_10px_rgba(255,107,53,0.7)]" />
          </span>
          <h1 className="text-balance text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            We only win when you win. Performance-based advertising that scales
            your revenue—not your costs.
          </h1>
          <p className="max-w-xl text-pretty text-base leading-relaxed text-[color:rgba(255,255,255,0.75)] sm:text-lg">
            Adcraze plugs in as your accountable growth team. We blend ruthless
            media buying, creative intelligence, and full-funnel CRO to unlock
            dependable acquisition for founders and marketing leaders who are
            done wasting spend.
          </p>
          <div className="flex flex-col gap-4 text-sm font-semibold sm:flex-row">
            <a
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-sky)] px-6 py-3 uppercase tracking-[0.25em] text-[var(--color-midnight)] shadow-[0_12px_30px_rgba(42,127,255,0.35)] transition hover:bg-[var(--color-orange)]"
              href="#lead-form"
            >
              Get My Free Audit
              <span className="transition group-hover:translate-x-1">→</span>
            </a>
            <a
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 uppercase tracking-[0.25em] text-[color:rgba(255,255,255,0.8)] transition hover:border-white hover:bg-white/10"
              href="#consultation"
            >
              Book Consultation
            </a>
          </div>
          <div className="grid gap-4 pt-6 sm:grid-cols-5 sm:items-center">
            {trustLogos.map((logo) => (
              <div
                key={logo}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-center text-xs font-semibold uppercase tracking-[0.3em] text-[color:rgba(255,255,255,0.6)]"
              >
                {logo}
              </div>
            ))}
          </div>
        </div>

        <div className="flex w-full max-w-md flex-col gap-6 lg:w-[420px]">
          <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-6 shadow-[var(--shadow-card)] backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[color:rgba(255,255,255,0.55)]">
              results that compound
            </p>
            <div className="mt-4 grid gap-5">
              {proofPoints.map((point) => (
                <div key={point.label} className="rounded-2xl bg-white/5 p-4">
                  <p className="text-4xl font-semibold text-white">
                    {point.value}
                  </p>
                  <p className="mt-1 text-sm font-medium uppercase tracking-[0.25em] text-[color:rgba(255,255,255,0.6)]">
                    {point.label}
                  </p>
                  <p className="mt-1 text-xs text-[color:rgba(255,255,255,0.55)]">
                    {point.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      <section className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Replace guesswork with accountable growth.
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-[color:rgba(255,255,255,0.7)]">
            If you&apos;re tired of vague reports and agencies that can&apos;t
            explain where your money went, this is for you. Our team builds
            transparent systems where every decision is tied to revenue impact.
          </p>
          <div className="space-y-4">
            {painPoints.map((pain) => (
              <div
                key={pain}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm leading-relaxed text-[color:rgba(255,255,255,0.8)]"
              >
                <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-orange)]/20 text-[var(--color-orange)]">
                  !
                </span>
                <p>{pain}</p>
              </div>
            ))}
          </div>
        </div>
        <div id="lead-form">
          <LeadForm />
        </div>
      </section>

      <section className="rounded-3xl border border-white/10 bg-[var(--color-midnight)]/70 p-10 shadow-[var(--shadow-card)] backdrop-blur">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center">
          <div className="lg:w-1/2">
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Why growth-stage brands switch to Adcraze
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[color:rgba(255,255,255,0.7)]">
              We combine senior strategists, conversion copywriters, designers,
              and data scientists into one integrated team so you can stop
              juggling agencies and finally scale with confidence.
            </p>
          </div>
          <div className="grid flex-1 gap-4 md:grid-cols-3 lg:grid-cols-3">
            {differentiators.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <h3 className="text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[color:rgba(255,255,255,0.7)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[color:rgba(255,255,255,0.5)]">
            data-backed execution
          </p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            A roadmap engineered for predictable scale
          </h2>
          <p className="text-base leading-relaxed text-[color:rgba(255,255,255,0.7)]">
            You’ll know exactly what we’re testing, why it matters, and how it
            ties back to revenue. Weekly sprints keep us accountable to the plan
            and the numbers.
          </p>
          <div className="flex flex-col gap-6">
            {processSteps.map((step, index) => (
              <div
                key={step.title}
                className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-sky)]/15 text-sm font-semibold text-[var(--color-sky)]">
                  {index + 1}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[color:rgba(255,255,255,0.7)]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {caseStudies.map((study) => (
            <article
              key={study.brand}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.4em] text-[color:rgba(255,255,255,0.45)]">
                  {study.brand}
                </p>
                <p className="mt-4 text-4xl font-semibold text-white">
                  {study.metric}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-white">
                  {study.headline}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[color:rgba(255,255,255,0.7)]">
                  {study.insight}
                </p>
              </div>
              <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[color:rgba(255,255,255,0.6)]">
                Verified results
                <span className="text-base text-[var(--color-sky)]">★</span>
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[var(--shadow-card)] backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[color:rgba(255,255,255,0.4)]">
            Clients say it best
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
            “They behave like an in-house growth arm—because they are.”
          </h2>
          <div className="mt-8 grid gap-6">
            {testimonials.map((testimonial) => (
              <blockquote
                key={testimonial.author}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <p className="text-lg leading-relaxed text-[color:rgba(255,255,255,0.85)]">
                  “{testimonial.quote}”
                </p>
                <footer className="mt-4 text-sm font-semibold text-white">
                  {testimonial.author}{" "}
                  <span className="font-normal text-[color:rgba(255,255,255,0.6)]">
                    — {testimonial.role}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
        <ConsultationForm />
      </section>

      <section className="rounded-3xl border border-white/10 bg-white/5 p-10 shadow-[var(--shadow-card)] backdrop-blur">
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          We report on growth like your CFO is on the call
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[color:rgba(255,255,255,0.75)]">
          Weekly forecasts, transparent dashboards, and direct access to the
          senior strategists building your campaigns. You&apos;ll know what was
          spent, what it returned, and what we&apos;re testing next—every single
          week.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <h3 className="text-lg font-semibold text-white">
                {faq.question}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[color:rgba(255,255,255,0.75)]">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer className="flex flex-col items-center gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-[var(--color-midnight)]/80 via-[var(--color-navy-soft)]/90 to-[var(--color-midnight)]/80 p-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.45em] text-[color:rgba(255,255,255,0.5)]">
          ready when you are
        </p>
        <h2 className="max-w-3xl text-balance text-4xl font-semibold text-white sm:text-5xl">
          Stop wasting ad dollars. Start scaling on performance.
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-[color:rgba(255,255,255,0.75)]">
          We partner with founders and marketing leaders who demand clarity,
          accountability, and compounding growth. If that sounds like you,
          we&apos;re ready.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <a
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-sky)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-[var(--color-midnight)] transition hover:bg-[var(--color-orange)]"
            href="#lead-form"
          >
            Start With An Audit
            <span className="transition group-hover:translate-x-1">→</span>
          </a>
          <a
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-[color:rgba(255,255,255,0.8)] transition hover:border-white hover:bg-white/10"
            href="mailto:hello@adcraze.com"
          >
            hello@adcraze.com
          </a>
        </div>
        <p className="text-xs text-[color:rgba(255,255,255,0.4)]">
          © {new Date().getFullYear()} Adcraze. Performance-driven digital
          advertising.
        </p>
      </footer>
    </main>
  );
}

"use client";

import { FormEvent, useMemo, useState } from "react";

type LeadFormState = {
  fullName: string;
  email: string;
  company: string;
  monthlySpend: string;
  primaryGoal: string;
  message: string;
};

const monthlySpendOptions = [
  "< $10K",
  "$10K - $25K",
  "$25K - $50K",
  "$50K - $100K",
  "$100K+",
];

const goalOptions = [
  "Scale profitable campaigns",
  "Fix attribution & tracking",
  "Lower CPA / CAC",
  "Launch new offers",
  "Other",
];

const initialFormState: LeadFormState = {
  fullName: "",
  email: "",
  company: "",
  monthlySpend: "",
  primaryGoal: "",
  message: "",
};

type SubmissionStatus = "idle" | "loading" | "success" | "error";

export function LeadForm() {
  const [formState, setFormState] = useState<LeadFormState>(initialFormState);
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isDisabled = useMemo(
    () =>
      status === "loading" ||
      !formState.fullName.trim() ||
      !formState.email.trim() ||
      !formState.company.trim() ||
      !formState.monthlySpend ||
      !formState.primaryGoal,
    [formState, status],
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isDisabled) return;

    try {
      setStatus("loading");
      setErrorMessage(null);

      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          source: "lead-form",
          ...formState,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      setStatus("success");
      setFormState(initialFormState);
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <form
      className="rounded-3xl bg-white/5 p-8 shadow-[var(--shadow-card)] backdrop-blur"
      onSubmit={handleSubmit}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:rgba(255,255,255,0.65)]">
            Take the first step
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-white">
            Request your performance audit
          </h3>
        </div>
        {status === "success" && (
          <span className="rounded-full bg-[var(--color-sky)] px-3 py-1 text-xs font-semibold uppercase text-[var(--color-midnight)]">
            Submitted
          </span>
        )}
      </div>
      <p className="mt-3 text-sm text-[color:rgba(255,255,255,0.75)]">
        Drop your details and we&apos;ll send a tailored growth plan within 24
        hours.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm font-medium text-white">
          Full name*
          <input
            className="rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white transition focus:border-[var(--color-sky)] focus:outline-none focus:ring-2 focus:ring-[var(--color-sky)]/30"
            name="fullName"
            autoComplete="name"
            required
            value={formState.fullName}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                fullName: event.target.value,
              }))
            }
            placeholder="Jane Founder"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm font-medium text-white">
          Work email*
          <input
            className="rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white transition focus:border-[var(--color-sky)] focus:outline-none focus:ring-2 focus:ring-[var(--color-sky)]/30"
            type="email"
            name="email"
            autoComplete="email"
            required
            value={formState.email}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                email: event.target.value,
              }))
            }
            placeholder="jane@brand.com"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm font-medium text-white">
          Company*
          <input
            className="rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white transition focus:border-[var(--color-sky)] focus:outline-none focus:ring-2 focus:ring-[var(--color-sky)]/30"
            name="company"
            autoComplete="organization"
            required
            value={formState.company}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                company: event.target.value,
              }))
            }
            placeholder="Brand Inc."
          />
        </label>

        <label className="flex flex-col gap-1 text-sm font-medium text-white">
          Monthly ad spend*
          <select
            className="rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white transition focus:border-[var(--color-sky)] focus:outline-none focus:ring-2 focus:ring-[var(--color-sky)]/30"
            name="monthlySpend"
            required
            value={formState.monthlySpend}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                monthlySpend: event.target.value,
              }))
            }
          >
            <option value="">Select range</option>
            {monthlySpendOptions.map((option) => (
              <option className="text-slate-900" key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm font-medium text-white md:col-span-2">
          Primary growth goal*
          <div className="grid gap-2 md:grid-cols-2">
            {goalOptions.map((goal) => {
              const isSelected = formState.primaryGoal === goal;
              return (
                <button
                  key={goal}
                  type="button"
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition ${
                    isSelected
                      ? "border-[var(--color-sky)] bg-[var(--color-sky)]/10 text-white"
                      : "border-white/10 bg-white/5 text-[color:rgba(255,255,255,0.8)] hover:border-white/30 hover:bg-white/10"
                  }`}
                  onClick={() =>
                    setFormState((prev) => ({
                      ...prev,
                      primaryGoal: goal,
                    }))
                  }
                >
                  <span>{goal}</span>
                  <span
                    className={`h-3 w-3 rounded-full ${
                      isSelected
                        ? "bg-[var(--color-sky)] shadow-[0_0_8px_rgba(42,127,255,0.6)]"
                        : "border border-white/30"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </label>

        <label className="flex flex-col gap-1 text-sm font-medium text-white md:col-span-2">
          What should we know?
          <textarea
            className="min-h-[120px] rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white transition focus:border-[var(--color-sky)] focus:outline-none focus:ring-2 focus:ring-[var(--color-sky)]/30"
            name="message"
            value={formState.message}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                message: event.target.value,
              }))
            }
            placeholder="Tell us about your offer, current funnel, or what keeps you up at night."
          />
        </label>
      </div>

      {status === "error" && errorMessage && (
        <p className="mt-4 rounded-xl border border-red-500/60 bg-red-500/10 px-4 py-3 text-sm text-red-100">
          {errorMessage}
        </p>
      )}

      {status === "success" && (
        <p className="mt-4 rounded-xl border border-[var(--color-sky)]/40 bg-[var(--color-sky)]/10 px-4 py-3 text-sm text-[color:rgba(255,255,255,0.95)]">
          Thanks—we&apos;ll review your account and send personalized next steps
          within one business day.
        </p>
      )}

      <button
        className="group mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-sky)] px-5 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-midnight)] transition hover:bg-[var(--color-orange)] focus:outline-none focus:ring-4 focus:ring-[var(--color-sky)]/30"
        type="submit"
        disabled={isDisabled}
      >
        {status === "loading" ? "Sending..." : "Get My Free Audit"}
        <span className="text-base transition group-hover:translate-x-1">→</span>
      </button>

      <p className="mt-3 text-center text-xs text-[color:rgba(255,255,255,0.55)]">
        We keep it simple: if we can&apos;t find at least a 3x improvement
        opportunity, we&apos;ll tell you straight.
      </p>
    </form>
  );
}

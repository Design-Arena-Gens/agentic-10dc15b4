"use client";

import { FormEvent, useMemo, useState } from "react";

type ConsultationFormState = {
  fullName: string;
  email: string;
  role: string;
  preferredDay: string;
  preferredTime: string;
  agenda: string;
};

const initialState: ConsultationFormState = {
  fullName: "",
  email: "",
  role: "",
  preferredDay: "",
  preferredTime: "",
  agenda: "",
};

const days = ["This Week", "Next Week", "Within 2 Weeks"];
const times = ["Morning (9-11am)", "Midday (11am-2pm)", "Afternoon (2-5pm)"];

type SubmitState = "idle" | "loading" | "success" | "error";

export function ConsultationForm() {
  const [formState, setFormState] =
    useState<ConsultationFormState>(initialState);
  const [status, setStatus] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isDisabled = useMemo(
    () =>
      status === "loading" ||
      !formState.fullName.trim() ||
      !formState.email.trim() ||
      !formState.role.trim() ||
      !formState.preferredDay ||
      !formState.preferredTime,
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
          source: "consultation",
          ...formState,
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to book at this time.");
      }

      setStatus("success");
      setFormState(initialState);
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    }
  };

  return (
    <section
      id="consultation"
      className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-[var(--shadow-card)] backdrop-blur"
    >
      <div className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[color:rgba(255,255,255,0.4)]">
          Prefer real-time?
        </p>
        <h3 className="text-3xl font-semibold text-white">
          Book a 30-minute strategy call
        </h3>
        <p className="text-sm leading-relaxed text-[color:rgba(255,255,255,0.75)]">
          Meet one of our senior strategists to audit your funnel, uncover
          wasted spend, and map a 90-day plan for profitable scale.
        </p>
      </div>

      <form
        className="mt-6 grid gap-4"
        onSubmit={handleSubmit}
        aria-label="Book a consultation"
      >
        <label className="flex flex-col gap-1 text-sm font-medium text-white">
          Full name*
          <input
            className="rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white transition focus:border-[var(--color-orange)] focus:outline-none focus:ring-2 focus:ring-[var(--color-orange)]/40"
            name="fullName"
            required
            autoComplete="name"
            value={formState.fullName}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                fullName: event.target.value,
              }))
            }
            placeholder="Alex Marketing"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm font-medium text-white">
          Work email*
          <input
            className="rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white transition focus:border-[var(--color-orange)] focus:outline-none focus:ring-2 focus:ring-[var(--color-orange)]/40"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={formState.email}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                email: event.target.value,
              }))
            }
            placeholder="alex@brand.com"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm font-medium text-white">
          Role*
          <input
            className="rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white transition focus:border-[var(--color-orange)] focus:outline-none focus:ring-2 focus:ring-[var(--color-orange)]/40"
            name="role"
            required
            value={formState.role}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                role: event.target.value,
              }))
            }
            placeholder="Founder, Marketing Manager, CMO..."
          />
        </label>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="flex flex-col gap-1 text-sm font-medium text-white">
            Preferred timing*
            <select
              className="rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white transition focus:border-[var(--color-orange)] focus:outline-none focus:ring-2 focus:ring-[var(--color-orange)]/40"
              name="preferredDay"
              required
              value={formState.preferredDay}
              onChange={(event) =>
                setFormState((prev) => ({
                  ...prev,
                  preferredDay: event.target.value,
                }))
              }
            >
              <option value="">Choose a window</option>
              {days.map((day) => (
                <option className="text-slate-900" key={day} value={day}>
                  {day}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 text-sm font-medium text-white">
            Preferred slot*
            <select
              className="rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white transition focus:border-[var(--color-orange)] focus:outline-none focus:ring-2 focus:ring-[var(--color-orange)]/40"
              name="preferredTime"
              required
              value={formState.preferredTime}
              onChange={(event) =>
                setFormState((prev) => ({
                  ...prev,
                  preferredTime: event.target.value,
                }))
              }
            >
              <option value="">Choose a slot</option>
              {times.map((time) => (
                <option className="text-slate-900" key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="flex flex-col gap-1 text-sm font-medium text-white">
          What should we prepare?
          <textarea
            className="min-h-[120px] rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white transition focus:border-[var(--color-orange)] focus:outline-none focus:ring-2 focus:ring-[var(--color-orange)]/40"
            name="agenda"
            value={formState.agenda}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                agenda: event.target.value,
              }))
            }
            placeholder="Share your current metrics, funnel, or topics you want to cover."
          />
        </label>

        {status === "error" && errorMessage && (
          <p className="rounded-xl border border-red-500/60 bg-red-500/10 px-4 py-3 text-sm text-red-100">
            {errorMessage}
          </p>
        )}

        {status === "success" && (
          <p className="rounded-xl border border-[var(--color-orange)]/40 bg-[var(--color-orange)]/10 px-4 py-3 text-sm text-[color:rgba(255,255,255,0.95)]">
            Locked in. Expect a calendar invite from our team within the hour.
          </p>
        )}

        <button
          className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-orange)] px-5 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-[var(--color-midnight)] shadow-[0_12px_30px_rgba(255,107,53,0.35)] transition hover:bg-[#ff814f] focus:outline-none focus:ring-4 focus:ring-[var(--color-orange)]/40 disabled:cursor-not-allowed disabled:opacity-70"
          type="submit"
          disabled={isDisabled}
        >
          {status === "loading" ? "Booking..." : "Schedule My Strategy Call"}
          <span className="text-base transition group-hover:translate-x-1">
            ↗
          </span>
        </button>

        <p className="text-center text-xs text-[color:rgba(255,255,255,0.55)]">
          You&apos;ll meet directly with a senior strategist—no junior handoffs
          or fluffy pitch decks.
        </p>
      </form>
    </section>
  );
}

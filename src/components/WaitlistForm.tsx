"use client";

import { useActionState, useId } from "react";
import { CheckCircle } from "@phosphor-icons/react";
import { joinWaitlist } from "@/app/apply/actions";

export default function WaitlistForm() {
  const [state, action, pending] = useActionState(joinWaitlist, null);
  const id = useId();

  if (state?.success) {
    return (
      <p role="status" className="flex max-w-md items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-5 py-4 text-[14px] font-semibold text-white">
        <CheckCircle size={22} weight="fill" className="shrink-0 text-white" />
        You&apos;re on the list. We&apos;ll email you when applications open.
      </p>
    );
  }

  return (
    <form action={action} className="w-full max-w-md">
      <label htmlFor={`${id}-email`} className="eyebrow mb-3 block">
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id={`${id}-email`}
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@university.edu"
          required
          aria-invalid={state?.error ? true : undefined}
          aria-describedby={state?.error ? `${id}-error` : undefined}
          className="min-h-12 w-full flex-1 rounded-full border border-white/25 bg-white/10 px-5 text-[15px] font-medium text-white placeholder-white/45 transition-colors hover:border-white/40 focus:border-white"
        />
        <button type="submit" disabled={pending} className="btn btn-primary shrink-0 disabled:opacity-60">
          {pending ? "Joining…" : "Join waitlist"}
        </button>
      </div>
      <p id={`${id}-error`} aria-live="polite" className="mt-3 min-h-5 text-[13px] font-medium text-[#ff8fa3]">
        {state?.error ?? ""}
      </p>
    </form>
  );
}

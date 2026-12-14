"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { person } from "@/data/portfolio";
import { ease } from "@/lib/animation/config";

type Status = "idle" | "sending" | "sent" | "fallback" | "error";

/**
 * Posts to /api/contact (Resend, when RESEND_API_KEY is set).
 * If the server has no mail provider configured, it falls back to opening the visitor's mail app.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
        return;
      }
      if (res.status === 501) {
        const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
        window.location.href = `mailto:${person.email}?subject=${encodeURIComponent("Hello from your portfolio")}&body=${body}`;
        setStatus("fallback");
        return;
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  const field =
    "w-full rounded-xl border border-hairline bg-black/40 px-4 py-3.5 text-bone placeholder:text-ash/70 focus:border-bone/50 focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="space-y-3" noValidate={false}>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="mono text-ash">Name</span>
          <input name="name" required autoComplete="name" className={`${field} mt-1.5`} placeholder="Your name" />
        </label>
        <label className="block">
          <span className="mono text-ash">Email</span>
          <input name="email" type="email" required autoComplete="email" className={`${field} mt-1.5`} placeholder="you@domain.com" />
        </label>
      </div>
      <label className="block">
        <span className="mono text-ash">What&apos;s on your mind</span>
        <textarea name="message" required rows={4} className={`${field} mt-1.5 resize-none`} placeholder="Say hi, share a project, talk craft…" />
      </label>
      {/* honeypot */}
      <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="flex flex-wrap items-center gap-4 pt-2">
        <motion.button
          type="submit"
          whileTap={{ scale: 0.97 }}
          disabled={status === "sending"}
          className="rounded-full bg-bone px-6 py-3.5 text-sm font-medium text-black disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send it ↗"}
        </motion.button>
        <AnimatePresence mode="wait">
          {status !== "idle" && status !== "sending" && (
            <motion.p
              key={status}
              role="status"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: ease.css }}
              className="mono text-bone/80"
            >
              {status === "sent" && "Got it. I'll write back soon."}
              {status === "fallback" && "Opening your mail app…"}
              {status === "error" && (
                <>
                  Something broke. Email me at <a className="u-link text-bone" href={`mailto:${person.email}`}>{person.email}</a>
                </>
              )}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

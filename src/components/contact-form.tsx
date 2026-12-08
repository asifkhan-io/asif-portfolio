"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Send } from "lucide-react";

type FormStatus =
  | { kind: "success"; message: string }
  | { kind: "error"; message: string }
  | null;

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setStatus({ kind: "error", message: "Please complete all three fields." });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({
        kind: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    if (message.length < 10) {
      setStatus({
        kind: "error",
        message: "Please add a little more detail (at least 10 characters).",
      });
      return;
    }

    setStatus({
      kind: "success",
      message:
        "Your message looks good. Delivery is not connected yet, so it has not been sent.",
    });
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <label className="form-field">
          <span>Your name</span>
          <input
            autoComplete="name"
            name="name"
            placeholder="How should I address you?"
            required
          />
        </label>
        <label className="form-field">
          <span>Email address</span>
          <input
            autoComplete="email"
            name="email"
            placeholder="you@company.com"
            required
            type="email"
          />
        </label>
      </div>
      <label className="form-field">
        <span>What would you like to talk about?</span>
        <textarea
          name="message"
          placeholder="A little context helps me get back to you."
          required
          rows={4}
        />
      </label>
      <div className="form-footer">
        <p aria-live="polite" className={`form-status ${status?.kind ?? ""}`}>
          {status && (
            <>
              {status.kind === "success" ? (
                <Check aria-hidden="true" size={16} />
              ) : (
                <ArrowUpRight aria-hidden="true" size={16} />
              )}
              {status.message}
            </>
          )}
        </p>
        <button className="button button-primary submit-button" type="submit">
          Check message <Send aria-hidden="true" size={15} />
        </button>
      </div>
    </form>
  );
}

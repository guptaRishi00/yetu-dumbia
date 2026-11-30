"use client";

import { useActionState, useEffect, useLayoutEffect, useRef } from "react";
import { sendContact } from "@/app/contact/actions";
import { ArrowRight, Check } from "@/components/site/Icons";
import { getLenis, gsap, MOTION_OK, prefersReducedMotion } from "@/lib/motion";
import {
  EMPTY_VALUES,
  FIELDS,
  HONEYPOT,
  INITIAL_STATE,
  LIMITS,
  TOPICS,
  type ContactErrors,
  type ContactField,
} from "./contact-schema";

/*
 * Contrast on the mist card (#e1f0ee): labels ink 14:1, helper slate 5.4:1, errors 6.7:1,
 * field borders ink/55 3.6:1 (non-text 3:1). ERR is a functional colour for errors only.
 */
const ERR_TEXT = "text-[#9b2c1f]";
const FIELD =
  "block w-full rounded-[var(--radius-field)] border border-ink/55 bg-paper px-4 py-3.5 text-base text-ink transition-colors duration-300 hover:border-ink focus-visible:border-tide aria-[invalid=true]:border-2 aria-[invalid=true]:border-[#9b2c1f]";

const fieldId = (f: ContactField) => (f === "topic" ? `contact-topic-${TOPICS[0].value}` : `contact-${f}`);
const errorId = (f: ContactField) => `contact-${f}-error`;
const helpId = (f: ContactField) => `contact-${f}-help`;

/** Moves focus to an element and scrolls it into view (through Lenis when it is running). */
function focusInView(el: HTMLElement | null) {
  if (!el) return;
  el.focus({ preventScroll: true });
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(el, { offset: -128 });
  else el.scrollIntoView({ block: "start", behavior: prefersReducedMotion() ? "instant" : "smooth" });
}

/**
 * The contact form. Validation lives in the Server Action (app/contact/actions.ts); the
 * browser's own bubbles are off (`noValidate`) so every error is shown the same way: inline
 * under its field, and in a summary at the top that takes focus after a failed send.
 * The form keeps the person's input across a failed send (values come back from the action).
 */
export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContact, INITIAL_STATE);
  const summary = useRef<HTMLDivElement>(null);

  const errors: ContactErrors = state.ok ? {} : state.errors;
  const values = state.ok ? EMPTY_VALUES : state.values;
  const failed = FIELDS.filter((f) => errors[f]);

  // A failed send: take the person to the list of what to fix.
  useEffect(() => {
    if (!state.ok && Object.keys(state.errors).length > 0) focusInView(summary.current);
  }, [state]);

  if (state.ok) return <Sent />;

  /** aria-describedby for a field: its helper text and, when present, its error. */
  const describedBy = (f: ContactField, hasHelp: boolean) =>
    [hasHelp ? helpId(f) : null, errors[f] ? errorId(f) : null].filter(Boolean).join(" ") || undefined;

  return (
    <div>
      <h2 id="contact-form-title" className="display text-[clamp(1.875rem,3vw,2.5rem)]">
        Send a <span className="mark">message.</span>
      </h2>
      <p className="mt-3 text-slate">All fields are required unless marked optional.</p>

      <form
        action={formAction}
        noValidate
        aria-labelledby="contact-form-title"
        aria-busy={pending}
        className="relative mt-8"
      >
        {failed.length > 0 && (
          <div
            ref={summary}
            tabIndex={-1}
            role="alert"
            aria-labelledby="contact-errors-title"
            className="mb-8 rounded-[var(--radius-field)] border-2 border-[#9b2c1f] bg-paper p-5 md:p-6"
          >
            <h3 id="contact-errors-title" className="font-semibold text-ink">
              {failed.length === 1 ? "Please check one thing before sending" : `Please check ${failed.length} things before sending`}
            </h3>
            <ul className="mt-3 space-y-2">
              {failed.map((f) => (
                <li key={f}>
                  <a
                    href={`#${fieldId(f)}`}
                    onClick={(e) => {
                      e.preventDefault();
                      focusInView(document.getElementById(fieldId(f)));
                    }}
                    className={`font-medium underline decoration-1 underline-offset-4 ${ERR_TEXT}`}
                  >
                    {errors[f]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="grid gap-7 md:grid-cols-2 md:gap-x-5">
          {/* Name */}
          <div className="md:col-span-2">
            <Label htmlFor="contact-name">Your name</Label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={LIMITS.name}
              defaultValue={values.name}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={describedBy("name", false)}
              className={FIELD}
            />
            <FieldError field="name" errors={errors} />
          </div>

          {/* Email */}
          <div>
            <Label htmlFor="contact-email">Email</Label>
            <input
              id="contact-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              required
              maxLength={LIMITS.email}
              defaultValue={values.email}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={describedBy("email", true)}
              className={FIELD}
            />
            <Help field="email">Yetu will reply to this address.</Help>
            <FieldError field="email" errors={errors} />
          </div>

          {/* Phone (optional) */}
          <div>
            <Label htmlFor="contact-phone" optional>
              Phone
            </Label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              maxLength={LIMITS.phone}
              defaultValue={values.phone}
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={describedBy("phone", true)}
              className={FIELD}
            />
            <Help field="phone">Only if you would like a call back.</Help>
            <FieldError field="phone" errors={errors} />
          </div>

          {/* Topic: her four pillars as radio pills. */}
          <fieldset
            role="radiogroup"
            aria-required="true"
            aria-invalid={errors.topic ? true : undefined}
            aria-describedby={errors.topic ? errorId("topic") : undefined}
            className="md:col-span-2"
          >
            <legend className="mb-3 font-semibold text-ink">What would you like help with?</legend>
            <div className="flex flex-wrap gap-2.5">
              {TOPICS.map((t) => (
                <label key={t.value} className="relative cursor-pointer">
                  <input
                    id={`contact-topic-${t.value}`}
                    type="radio"
                    name="topic"
                    value={t.value}
                    required
                    defaultChecked={values.topic === t.value}
                    className="peer sr-only"
                  />
                  <span
                    className={`inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-button)] border bg-paper px-4.5 py-2.5 text-[0.975rem] font-medium text-ink transition-colors duration-300 select-none peer-checked:border-tide peer-checked:bg-tide peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-tide-bright hover:border-tide [&>svg]:hidden peer-checked:[&>svg]:block ${
                      errors.topic ? "border-[#9b2c1f]" : "border-ink/55"
                    }`}
                  >
                    <Check className="text-base" />
                    {t.label}
                  </span>
                </label>
              ))}
            </div>
            <FieldError field="topic" errors={errors} />
          </fieldset>

          {/* Message */}
          <div className="md:col-span-2">
            <Label htmlFor="contact-message">Your message</Label>
            <textarea
              id="contact-message"
              name="message"
              rows={6}
              required
              minLength={LIMITS.messageMin}
              maxLength={LIMITS.messageMax}
              defaultValue={values.message}
              aria-invalid={errors.message ? true : undefined}
              aria-describedby={describedBy("message", true)}
              className={`${FIELD} min-h-40 resize-y leading-relaxed`}
            />
            <Help field="message">
              A few lines about where you are and what you would like to change. {LIMITS.messageMin} to{" "}
              {LIMITS.messageMax} characters.
            </Help>
            <FieldError field="message" errors={errors} />
          </div>
        </div>

        {/* Honeypot: hidden from people and assistive tech, filled only by bots. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="contact-fax">Fax line, leave empty</label>
          <input id="contact-fax" type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" defaultValue="" />
        </div>

        <div className="mt-9">
          <button
            type="submit"
            disabled={pending}
            className="btn btn-primary w-full disabled:cursor-wait disabled:opacity-80 sm:w-auto"
          >
            {pending ? "Sending…" : "Send message"}
            {!pending && <ArrowRight className="arrow-nudge text-lg" />}
          </button>
        </div>
      </form>
    </div>
  );
}

function Label({ htmlFor, optional, children }: { htmlFor: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-2.5 block font-semibold text-ink">
      {children}
      {optional && <span className="font-normal text-slate"> (optional)</span>}
    </label>
  );
}

function Help({ field, children }: { field: ContactField; children: React.ReactNode }) {
  return (
    <p id={helpId(field)} className="mt-2 text-sm text-slate">
      {children}
    </p>
  );
}

function FieldError({ field, errors }: { field: ContactField; errors: ContactErrors }) {
  const message = errors[field];
  if (!message) return null;
  return (
    <p id={errorId(field)} className={`mt-2 text-sm font-medium ${ERR_TEXT}`}>
      {message}
    </p>
  );
}

/**
 * Sent: replaces the form. Focus moves here so the confirmation is read out; the tick draws
 * itself and the words settle in, as the feedback that the message went through.
 */
function Sent() {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    focusInView(el);
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const tick = el.querySelector<SVGPathElement>("[data-sent-tick] path");
      const len = tick?.getTotalLength() ?? 0;
      gsap
        .timeline()
        .fromTo(el.querySelectorAll("[data-sent-item]"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1 })
        .fromTo(tick, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.7, ease: "power2.inOut" }, 0.2);
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} tabIndex={-1} aria-live="polite" className="py-6 outline-none md:py-10">
      <h2 data-sent-item className="display flex items-center gap-3 text-[clamp(1.875rem,3vw,2.5rem)]">
        <span data-sent-tick className="text-tide">
          <Check />
        </span>
        <span>
          Message <span className="mark">sent.</span>
        </span>
      </h2>
      {/* PLACEHOLDER: reply time to confirm with Yetu before launch. */}
      <p data-sent-item className="lede mt-5 max-w-[30rem] text-slate">
        Thank you. Yetu will reply within two working days.
      </p>
    </div>
  );
}

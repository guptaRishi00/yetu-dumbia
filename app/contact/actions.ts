"use server";

import {
  HONEYPOT,
  LIMITS,
  TOPICS,
  type ContactErrors,
  type ContactState,
  type ContactValues,
  type Topic,
} from "@/components/contact/contact-schema";

/*
 * Contact form Server Action. It is a public POST endpoint, so every field is validated
 * here regardless of what the browser checked. There is no auth by design: the form is for
 * prospects who have no account.
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS = /^[+()\d\s.-]+$/;
const TOPIC_VALUES: readonly string[] = TOPICS.map((t) => t.value);

/** A text field's value, or "" when it is missing or not a string (a File, say). */
function text(formData: FormData, key: string) {
  const v = formData.get(key);
  return typeof v === "string" ? v.trim() : "";
}

function isTopic(v: string): v is Topic {
  return TOPIC_VALUES.includes(v);
}

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values: ContactValues = {
    name: text(formData, "name"),
    email: text(formData, "email"),
    phone: text(formData, "phone"),
    topic: text(formData, "topic"),
    // Normalise line endings so the length check counts what the person typed.
    message: text(formData, "message").replace(/\r\n?/g, "\n"),
  };

  // Honeypot filled: a bot. Drop it without delivering, and answer like a success so the
  // bot learns nothing about the trap.
  const trap = formData.get(HONEYPOT);
  if (trap !== null && (typeof trap !== "string" || trap.trim() !== "")) {
    return { ok: true };
  }

  const errors: ContactErrors = {};

  if (!values.name) errors.name = "Please tell Yetu your name.";
  else if (values.name.length > LIMITS.name) errors.name = `Please keep your name under ${LIMITS.name} characters.`;

  if (!values.email) errors.email = "Please enter your email address so Yetu can reply.";
  else if (values.email.length > LIMITS.email || !EMAIL.test(values.email))
    errors.email = "Please enter a valid email address, like name@example.com.";

  if (values.phone) {
    const digits = values.phone.replace(/\D/g, "").length;
    if (values.phone.length > LIMITS.phone || !PHONE_CHARS.test(values.phone) || digits < 7 || digits > 15)
      errors.phone = "Please enter a phone number with 7 to 15 digits, or leave it empty.";
  }

  if (!values.topic) errors.topic = "Please choose one. Pick “Not sure yet” if you are unsure.";
  else if (!isTopic(values.topic)) errors.topic = "Please choose one of the options.";

  if (!values.message) errors.message = "Please write a short message.";
  else if (values.message.length < LIMITS.messageMin)
    errors.message = `Please write at least ${LIMITS.messageMin} characters.`;
  else if (values.message.length > LIMITS.messageMax)
    errors.message = `Please keep your message under ${LIMITS.messageMax} characters (it has ${values.message.length}).`;

  if (Object.keys(errors).length > 0) {
    // Echo the input back so the re-rendered form keeps it. An unknown topic is not echoed.
    return { ok: false, errors, values: { ...values, topic: isTopic(values.topic) ? values.topic : "" } };
  }

  // TODO: deliver (email/CRM) once Yetu picks a provider.
  // Do not log the message or the person's details here: it is private correspondence.

  return { ok: true };
}

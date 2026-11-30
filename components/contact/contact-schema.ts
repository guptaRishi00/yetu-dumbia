/*
 * Shared by the contact form (client) and its Server Action. A "use server" file may only
 * export async functions, so the topic list, limits and state types live here.
 */

/** "What would you like help with?": her four pillars, plus a way out for the unsure. */
export const TOPICS = [
  { value: "cross-culture", label: "Cross-Culture Skills" },
  { value: "money", label: "Money" },
  { value: "faith", label: "Faith" },
  { value: "relationship", label: "Relationships" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export type Topic = (typeof TOPICS)[number]["value"];

export const LIMITS = {
  name: 100,
  email: 254,
  phone: 30,
  messageMin: 10,
  messageMax: 2000,
} as const;

/** Name of the hidden honeypot input. People never see it; bots fill it. */
export const HONEYPOT = "fax_line";

export const FIELDS = ["name", "email", "phone", "topic", "message"] as const;
export type ContactField = (typeof FIELDS)[number];
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export type ContactState =
  | { ok: true }
  | { ok: false; errors: ContactErrors; values: ContactValues };

export const EMPTY_VALUES: ContactValues = { name: "", email: "", phone: "", topic: "", message: "" };

/** First render: nothing sent yet, nothing wrong yet. */
export const INITIAL_STATE: ContactState = { ok: false, errors: {}, values: EMPTY_VALUES };

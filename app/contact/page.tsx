import type { Metadata } from "next";
import { ContactClosing } from "@/components/contact/ContactClosing";
import { ContactFaq } from "@/components/contact/ContactFaq";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactMain } from "@/components/contact/ContactMain";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach Yetu Dumbia by email, phone or a free discovery call, or send a message. Holistic, trauma-informed life coaching online, across the United States.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactMain />
      <ContactFaq />
      <ContactClosing />
    </>
  );
}

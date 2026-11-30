import type { Metadata } from "next";
import { CheckIn } from "@/components/program/CheckIn";
import { Cycle } from "@/components/program/Cycle";
import { Faq } from "@/components/program/Faq";
import { FinalCta } from "@/components/program/FinalCta";
import { Framework } from "@/components/program/Framework";
import { Inside } from "@/components/program/Inside";
import { Myths } from "@/components/program/Myths";
import { ProgramHero } from "@/components/program/ProgramHero";
import { Proof } from "@/components/program/Proof";
import { Tried } from "@/components/program/Tried";
import { program } from "@/lib/site";

export const metadata: Metadata = {
  title: "The Breakthrough Path",
  description: `${program.tagline} Take the free 2-minute check-in or book a discovery call with Yetu Dumbia.`,
};

/** The course funnel: promise, the problem, the path, proof, the check-in and the call. */
export default function ProgramPage() {
  return (
    <>
      <ProgramHero />
      <Tried />
      <Cycle />
      <Myths />
      <Framework />
      <Inside />
      <CheckIn />
      <Proof />
      <Faq />
      <FinalCta />
    </>
  );
}

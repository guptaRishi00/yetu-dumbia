import type { Metadata } from "next";
import { AboutCta } from "@/components/about/AboutCta";
import { AboutHero } from "@/components/about/AboutHero";
import { Belief } from "@/components/about/Belief";
import { Credentials } from "@/components/about/Credentials";
import { FaithLeadership } from "@/components/about/FaithLeadership";
import { StoryChapters } from "@/components/about/StoryChapters";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Yetu Dumbia, PCC: a holistic, trauma-informed life coach who arrived in the United States as a refugee and now equips people and faith leaders to break through.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <StoryChapters />
      <Belief />
      <Credentials />
      <FaithLeadership />
      <AboutCta />
    </>
  );
}

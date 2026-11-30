import { Community } from "@/components/home/Community";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { PathTeaser } from "@/components/home/PathTeaser";
import { Pillars } from "@/components/home/Pillars";
import { StoryMoment } from "@/components/home/StoryMoment";
import { Testimonials } from "@/components/home/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Pillars />
      <StoryMoment />
      <PathTeaser />
      <Testimonials />
      <Community />
    </>
  );
}

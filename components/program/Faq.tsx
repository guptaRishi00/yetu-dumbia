import { Accordion } from "@/components/program/Accordion";
import { Line, Reveal } from "@/components/motion/Reveal";
import { faqs } from "@/lib/site";

/** Common questions on the warm band, sharing the accordion from "What is inside". */
export function Faq() {
  const items = faqs.map((f) => ({
    id: f.q,
    title: <span className="display block text-[clamp(1.35rem,2vw,1.75rem)] leading-tight">{f.q}</span>,
    content: <p className="max-w-[40rem] text-lg text-slate">{f.a}</p>,
  }));

  return (
    <section aria-labelledby="faq-title" className="bg-blush py-24 md:py-36">
      <div className="shell grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-4">
          <h2 id="faq-title" className="h-section">
            <Line>Questions,</Line>
            <Line>
              <span className="mark">answered.</span>
            </Line>
          </h2>
          <p data-reveal className="lede mt-6 max-w-[24rem] text-slate">
            Anything else on your mind? Bring it to the discovery call.
          </p>
        </Reveal>
        <Reveal className="lg:col-span-7 lg:col-start-6">
          <div data-reveal>
            <Accordion items={items} defaultOpen={0} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

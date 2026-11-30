import { Line, Reveal } from "@/components/motion/Reveal";
import { faqs } from "@/lib/site";

/** "Is coaching the same as therapy?" and "Can I work with Yetu online?": the first two. */
const ANSWERS = faqs.slice(0, 2);

/** Two answers people want before they write, as plain Q&A rows on a blush band. */
export function ContactFaq() {
  return (
    <section aria-labelledby="contact-faq-title" className="bg-blush py-24 md:py-36">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <h2 id="contact-faq-title" className="h-section">
            <Line>Before you</Line>
            <Line>
              <span className="mark">reach out.</span>
            </Line>
          </h2>
        </Reveal>
        <Reveal as="div" className="lg:col-span-6 lg:col-start-7">
          <dl className="border-b border-ink/10">
            {ANSWERS.map((f) => (
              <div key={f.q} data-reveal className="border-t border-ink/10 py-8 md:py-10">
                <dt className="display text-[clamp(1.5rem,2.2vw,2rem)]">{f.q}</dt>
                <dd className="mt-3 max-w-[34rem] text-lg leading-relaxed text-slate">{f.a}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

import { MythCard } from "@/components/program/MythCard";
import { Line, Reveal } from "@/components/motion/Reveal";
import { program } from "@/lib/site";

/** Myth vs reality on the warm band: four cards that turn over from the myth to the truth. */
export function Myths() {
  return (
    <section aria-labelledby="myths-title" className="bg-butter py-24 md:py-36">
      <div className="shell">
        <Reveal className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end md:gap-8">
          <h2 id="myths-title" className="h-section md:col-span-7">
            <Line>What you have heard,</Line>
            <Line>
              and what is <span className="mark">true.</span>
            </Line>
          </h2>
          <p data-reveal className="lede max-w-[26rem] text-slate md:col-span-5 md:justify-self-end">
            <span className="motion-reduce:hidden">Hover, tap or tab to a card to turn it over.</span>
            <span className="hidden motion-reduce:inline">Each myth sits above the reality behind it.</span>
          </p>
        </Reveal>

        <Reveal as="ul" className="mt-14 grid grid-cols-1 gap-5 md:mt-20 md:grid-cols-2 md:gap-6">
          {program.myths.map((m) => (
            <li key={m.myth} data-reveal>
              <MythCard myth={m.myth} reality={m.reality} />
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

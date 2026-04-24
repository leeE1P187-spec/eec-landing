import SectionHead from "./SectionHead";
import FeatureCard from "./FeatureCard";
import Appear from "./Appear";

export default function BookTrust() {
  return (
    <section className="sec sec-book" data-theme="dark">
      <div className="sec-inner">
        <SectionHead
          kicker="EASY TO BOOK, EASY TO TRUST"
          title="Built for how you actually work."
        />
        <div className="two-col">
          <Appear delayMs={0}>
          <FeatureCard
            index="A"
            title="WhatsApp updates with before / after photo reports"
            body="You'll get a message when we're on the way, another when we're done — with photos. No phone tag, no surprises. Good for landlords who need the pictures for the file."
            bullets={[
              "Arrival + completion pings",
              "Photo report per job",
              "One-thread history per property",
            ]}
          />
          </Appear>
          <Appear delayMs={120}>
          <FeatureCard
            index="B"
            title="Multi-property accounts for letting agents & property managers"
            body="One invoice across the portfolio, one point of contact, and job history per address. Sorted the way you actually need it sorted."
            bullets={[
              "Consolidated invoicing",
              "Per-address job history",
              "Turnaround SLAs on request",
            ]}
            accent
          />
          </Appear>
        </div>
      </div>
    </section>
  );
}

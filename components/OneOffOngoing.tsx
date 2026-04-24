import SectionHead from "./SectionHead";
import FeatureCard from "./FeatureCard";
import Appear from "./Appear";

export default function OneOffOngoing() {
  return (
    <section className="sec sec-oneoff" data-theme="dark">
      <div className="sec-inner">
        <SectionHead
          kicker="ONE-OFF OR ONGOING"
          title="Have us back as often as your place needs."
        />
        <div className="two-col">
          <Appear delayMs={0}>
            <FeatureCard
              index="01"
              title="Deep cleans & seasonal refresh"
              body="A proper reset — usually at the start of spring, before summer entertaining, or ahead of a sale. Everything we'd normally do, done top-to-bottom in one visit."
              bullets={[
                "One visit, full-site clean",
                "Before/after photo report",
                "Aftercare notes",
              ]}
            />
          </Appear>
          <Appear delayMs={120}>
            <FeatureCard
              index="02"
              title="Annual maintenance plans"
              body="Priority scheduling, a set rate and a standing visit so it never gets forgotten. Most customers go quarterly — we'll pick what makes sense for the property."
              bullets={[
                "Priority dates",
                "Fixed annual rate",
                "Gutter & facade check-ins",
              ]}
              accent
            />
          </Appear>
        </div>
      </div>
    </section>
  );
}

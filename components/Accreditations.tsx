import Icon from "./Icon";
import Appear from "./Appear";

type BadgeIcon = "star" | "check" | "shield";
const BADGES: { name: string; icon: BadgeIcon }[] = [
  { name: "Google 5★", icon: "star" },
  { name: "Checkatrade", icon: "check" },
  { name: "Which? Trusted Traders", icon: "shield" },
  { name: "TrustATrader", icon: "shield" },
  { name: "Fully Insured · £{{TBC}}M Public Liability", icon: "shield" },
  { name: "DBS Checked", icon: "check" },
];

export default function Accreditations() {
  return (
    <section className="sec sec-accred" data-theme="dark">
      <div className="sec-inner">
        <Appear className="accred-rail">
          <div className="accred-label">
            <span className="accred-dot" /> TRUSTED &amp; ACCREDITED
          </div>
          <div className="accred-scroll">
            <div className="accred-scroll-inner">
              {[...BADGES, ...BADGES].map((b, i) => (
                <span
                  key={i}
                  className={
                    "accred-pill" + (/\{\{TBC/.test(b.name) ? " tbc" : "")
                  }
                >
                  <Icon name={b.icon} size={14} /> {b.name}
                </span>
              ))}
            </div>
          </div>
        </Appear>
      </div>
    </section>
  );
}

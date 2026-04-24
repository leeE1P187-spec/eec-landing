import LogoMark from "./LogoMark";

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div className="footer-col">
      <h4>{title}</h4>
      <ul>
        {links.map((l) => (
          <li key={l} className={/\{\{TBC/.test(l) ? "tbc" : ""}>
            {l}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="sec-inner footer-inner">
        <div className="footer-brand">
          <LogoMark size={54} />
          <div>
            <div className="footer-word">
              ENHANCED
              <br />
              <span>EXTERIOR CLEANING</span>
            </div>
            <p className="footer-tag">
              Trusted by 100s · Hertfordshire and surrounding areas.
            </p>
          </div>
        </div>
        <div className="footer-cols">
          <FooterCol
            title="Services"
            links={[
              "Driveways",
              "Patios",
              "Decking",
              "Artificial Grass",
              "Roof Soft-Wash",
              "Gutters",
              "Render / UPVC / Facade",
            ]}
          />
          <FooterCol
            title="Company"
            links={["About", "Case Studies", "Packages", "Get a Quote"]}
          />
          <FooterCol
            title="Legal"
            links={["Privacy Policy", "Terms & Conditions", "Insurance & Accreditations"]}
          />
          <FooterCol
            title="Contact"
            links={[
              "@enhanced_exterior_cleaning",
              "Phone: {{TBC}}",
              "Email: {{TBC}}",
              "Service area: Hertfordshire",
            ]}
          />
        </div>
        <div className="footer-bottom">
          <div className="footer-sister">
            <span className="sister-dot" /> Need your car done too? See{" "}
            <a
              href="https://instagram.com/enhanced_valeting"
              target="_blank"
              rel="noreferrer"
            >
              @enhanced_valeting
            </a>
          </div>
          <div className="footer-meta">
            <span>© {new Date().getFullYear()} Enhanced Exterior Cleaning</span>
            <span>·</span>
            <span>Registered in England &amp; Wales</span>
            <span>·</span>
            <span className="tbc">Company No. {"{{TBC}}"}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

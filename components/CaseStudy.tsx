import SectionHead from "./SectionHead";
import PhotoSlot from "./PhotoSlot";
import Icon from "./Icon";
import Appear from "./Appear";

export default function CaseStudy() {
  return (
    <section className="sec sec-case" id="case-studies" data-theme="surface">
      <div className="sec-inner">
        <SectionHead
          kicker="CASE STUDY // 01"
          title="115 m² driveway & path — Stevenage."
          sub="Block paving the owner thought they'd have to replace. Moss out of every joint, oil stains lifted, re-sanded and sealed. Two days on site, back to how it looked when it went in."
        />
        <div className="case-grid">
          <Appear delayMs={0} className="case-photo case-photo-before">
            <PhotoSlot
              label="Driveway before — block paving, weathered, moss in joints"
              ratio="4/3"
            />
            <span className="case-tag case-tag-before">BEFORE</span>
          </Appear>
          <Appear delayMs={120} className="case-photo case-photo-after">
            <PhotoSlot
              label="Driveway after — cleaned, re-sanded, sealed"
              ratio="4/3"
            />
            <span className="case-tag case-tag-after">AFTER</span>
          </Appear>
          <Appear as="section" delayMs={240} className="case-side">
            <ul className="case-facts">
              <li>
                <span className="cf-k">Surface</span>
                <span className="cf-v">Block paving + path</span>
              </li>
              <li>
                <span className="cf-k">Coverage</span>
                <span className="cf-v">115 m²</span>
              </li>
              <li>
                <span className="cf-k">Method</span>
                <span className="cf-v">Rotary + soft-wash</span>
              </li>
              <li>
                <span className="cf-k">Duration</span>
                <span className="cf-v">2 days on site</span>
              </li>
              <li>
                <span className="cf-k">Finish</span>
                <span className="cf-v">Re-sanded &amp; sealed</span>
              </li>
            </ul>
            <blockquote className="case-quote tbc">
              &quot;{"{{TBC — real customer quote — Stevenage driveway}}"}&quot;
              <cite>— {"{{TBC — customer name, area}}"}</cite>
            </blockquote>
            <a href="#quote" className="btn btn-red btn-lg btn-glitch case-cta">
              <span className="btn-glitch-label" data-label="Book a site visit">
                Book a site visit
              </span>
              <Icon name="arrow" size={14} />
            </a>
          </Appear>
        </div>
      </div>
    </section>
  );
}

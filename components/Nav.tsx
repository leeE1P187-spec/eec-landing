import LogoMark from "./LogoMark";

const LINKS = ["Services", "Packages", "Case Studies", "About", "Contact"];

export default function Nav() {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <a href="#" className="nav-logo" aria-label="Enhanced Exterior Cleaning home">
          <LogoMark size={36} />
          <span className="nav-wordmark">
            <span className="wm-top">ENHANCED</span>
            <span className="wm-bot">EXTERIOR CLEANING</span>
          </span>
        </a>
        <ul className="nav-links">
          {LINKS.map((l) => (
            <li key={l}>
              <a href={"#" + l.toLowerCase().replace(/\s/g, "-")}>{l}</a>
            </li>
          ))}
        </ul>
        <a href="#quote" className="btn btn-red btn-glitch">
          <span className="btn-glitch-label" data-label="Get a Quote">
            Get a Quote
          </span>
        </a>
      </div>
    </nav>
  );
}

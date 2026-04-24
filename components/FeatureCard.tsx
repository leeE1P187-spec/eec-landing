export default function FeatureCard({
  index,
  title,
  body,
  bullets,
  accent,
}: {
  index: string;
  title: string;
  body: string;
  bullets: string[];
  accent?: boolean;
}) {
  return (
    <article className={"feature-card" + (accent ? " feature-card-accent" : "")}>
      <div className="feature-index">{index}</div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-body">{body}</p>
      <ul className="feature-bullets">
        {bullets.map((b) => (
          <li key={b}>
            <span className="fb-dot" />
            {b}
          </li>
        ))}
      </ul>
    </article>
  );
}

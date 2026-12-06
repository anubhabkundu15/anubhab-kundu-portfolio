import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChartNoAxesCombined, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/portfolio";
export function CvButton() {
  return (
    <Button variant="outline" disabled title="Awaiting Anubhab’s PDF CV">
      <Download /> Download CV
    </Button>
  );
}
export function PageIntro({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-intro">
      <div className="page-container reveal">
        <div className="section-kicker">{kicker}</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
export function ProjectCards({ limit }: { limit?: number }) {
  return (
    <div className="project-grid">
      {projects.slice(0, limit ?? projects.length).map((p) => (
        <Link key={p.slug} to="/projects/$slug" params={{ slug: p.slug }} className="project-link">
          <div className="project-image">
            {p.image ? (
              <img
                src={p.image}
                alt={
                  p.slug === "operational-management"
                    ? "Illustrative steel manufacturing facility"
                    : "Illustrative tea estate in West Bengal"
                }
                loading="lazy"
              />
            ) : (
              <div className="finance-art">
                <span>Business & finance</span>
                <strong>
                  A clearer view
                  <br />
                  of business capital.
                </strong>
                <ChartNoAxesCombined />
              </div>
            )}
            <span className="project-arrow">
              <ArrowUpRight size={18} />
            </span>
          </div>
          <div className="project-meta">
            <span>{p.category}</span>
            <span>{p.type}</span>
          </div>
          <h3 className="project-title">{p.title}</h3>
          <p className="project-description">{p.description}</p>
        </Link>
      ))}
    </div>
  );
}
export function ConnectBand() {
  return (
    <section className="connect-band">
      <div className="page-container connect-inner">
        <div>
          <div className="section-kicker">A conversation can create possibilities</div>
          <h2>
            Let’s create the next
            <br />
            chapter. Together.
          </h2>
          <p>
            Open to conversations with recruiters and teams shaping the future of logistics, supply
            chain and operations.
          </p>
        </div>
        <Button asChild variant="accent" size="lg">
          <Link to="/contact">
            Let’s connect <ArrowUpRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}
export function Timeline({
  items,
}: {
  items: { date: string; title: string; place: string; description: string }[];
}) {
  return (
    <div>
      {items.map((i) => (
        <article className="timeline-row" key={i.title}>
          <div className="timeline-date">{i.date}</div>
          <div>
            <h3>{i.title}</h3>
            <div className="place">{i.place}</div>
            {i.description && <p>{i.description}</p>}
          </div>
        </article>
      ))}
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUpRight,
  Hand,
  Boxes,
  Truck,
  Warehouse,
  Users,
  Workflow,
  ScanLine,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConnectBand, CvButton, ProjectCards } from "@/components/portfolio/content";
import { pageHead } from "@/lib/portfolio";
import portrait from "@/assets/anubhab_portrait.png.asset.json";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "MBA Student · Operations & Supply Chain",
      "Anubhab Kundu — MBA student at Lovely Professional University. Driving efficiency, managing operations and creating impact through research, communication and leadership.",
    ),
  component: Index,
});
function Index() {
  const capabilities = [
    {
      icon: Truck,
      title: "Supply chain & logistics",
      text: "Exploring how planning and coordination keep goods, information and businesses moving.",
    },
    {
      icon: Boxes,
      title: "Operations management",
      text: "Understanding the processes that turn resources into reliable, meaningful outcomes.",
    },
    {
      icon: Warehouse,
      title: "Inventory & warehousing",
      text: "Building knowledge of inventory flow, organization and efficient warehouse systems.",
    },
    {
      icon: Users,
      title: "Team coordination",
      text: "Bringing people together through clear communication, leadership and shared goals.",
    },
    {
      icon: Workflow,
      title: "Process improvement",
      text: "Looking closely at how things work and identifying opportunities for greater efficiency.",
    },
    {
      icon: ScanLine,
      title: "Analytical problem-solving",
      text: "Approaching challenges with curiosity, critical thinking and a practical perspective.",
    },
  ];
  return (
    <>
      <section className="home-hero">
        <div className="page-container hero-inner reveal">
          <div className="hero-topline">
            <span>Purpose-driven. People-focused.</span>
            <span className="availability">
              <span className="accent-dot" /> Open to opportunities
            </span>
          </div>
          <div className="hero-main">
            <p className="hero-greeting">
              <Hand /> Hello, I’m
            </p>
            <h1 className="hero-name">
              Anubhab
              <span className="surname">
                Kundu
                <span className="accent-period" />
              </span>
            </h1>
            <figure className="hero-portrait">
              <img src={portrait.url} alt="Portrait of Anubhab Kundu" width={1168} height={1346} />
            </figure>
            <div className="hero-stamp" aria-hidden="true">
              People.
              <br />
              Processes.
              <br />
              Possibilities.
            </div>
          </div>
          <div className="hero-bottom">
            <h2 className="hero-headline">
              Driving Efficiency.
              <br />
              Managing Operations.
              <br />
              <span>Creating Impact.</span>
            </h2>
            <div>
              <p className="hero-subtitle">
                MBA Student | Aspiring Operations & Supply Chain Management Professional
              </p>
              <p className="hero-summary">
                Turning curiosity into capability. I bring communication, leadership, analytical
                thinking and a collaborative mindset to the world of operations and supply chains.
              </p>
              <div className="hero-actions">
                <Button asChild>
                  <Link to="/projects">
                    View my work <ArrowUpRight />
                  </Link>
                </Button>
                <CvButton />
                <Button asChild variant="ghost">
                  <Link to="/contact">
                    Let’s connect <ArrowUpRight />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
          <div className="hero-footer">
            <span>MBA · Lovely Professional University · 2026–2028</span>
            <a href="#introduction">
              A little more about me <ArrowDown size={13} />
            </a>
          </div>
        </div>
      </section>
      <section className="interest-band">
        <div className="page-container interest-inner">
          <p className="interest-label">
            INSPIRED BY THE TEAMS
            <br />
            MOVING THE WORLD FORWARD
          </p>
          <span className="company-name">amazon</span>
          <span className="company-name">Flipkart</span>
          <span className="company-name">blinkit</span>
          <span className="company-name">FedEx</span>
        </div>
      </section>
      <section id="introduction" className="section page-container about-preview">
        <div>
          <div className="section-kicker">A little about me</div>
          <h2 className="section-heading">
            An analytical mind.
            <br />A people-first approach.
            <br />
            <span className="quiet">A drive to do better.</span>
          </h2>
        </div>
        <div className="about-copy">
          <p>
            I’m an MBA student at Lovely Professional University, with a background in Agriculture
            and a growing focus on logistics, supply chain and operations management.
          </p>
          <p>
            From tea-estate operations to hands-on field research, my experiences have taught me to
            listen, collaborate and find practical solutions. Now, I’m building the management
            perspective to create impact at a larger scale.
          </p>
          <Link className="text-link" to="/about">
            Get to know me <ArrowUpRight size={16} />
          </Link>
          <div className="stat-line">
            <div>
              <strong>MBA</strong>
              <span>Class of 2028 · Expected</span>
            </div>
            <div>
              <strong>3</strong>
              <span>Industry & field experiences</span>
            </div>
            <div>
              <strong>1</strong>
              <span>Clear direction: operations</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section project-section">
        <div className="page-container">
          <div className="section-kicker">Selected work</div>
          <div className="section-heading-row">
            <h2 className="section-heading">
              Learning by doing.
              <br />
              <span className="quiet">Thinking beyond the obvious.</span>
            </h2>
            <Link className="text-link" to="/projects">
              Explore all projects <ArrowUpRight size={16} />
            </Link>
          </div>
          <ProjectCards limit={2} />
        </div>
      </section>
      <section className="section page-container">
        <div className="section-kicker">Capabilities & career interests</div>
        <div className="section-heading-row">
          <h2 className="section-heading">
            Where I’m building
            <br />
            my expertise.
          </h2>
          <p>
            A foundation of practical experience, a mindset of continuous learning, and a clear
            focus on what comes next.
          </p>
        </div>
        <div className="capabilities-grid">
          {capabilities.map((c) => (
            <article className="capability" key={c.title}>
              <c.icon />
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </div>
      </section>
      <ConnectBand />
    </>
  );
}

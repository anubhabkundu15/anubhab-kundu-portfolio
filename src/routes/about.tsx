import { createFileRoute } from "@tanstack/react-router";
import { ConnectBand, PageIntro, Timeline } from "@/components/portfolio/content";
import { education, pageHead, skills } from "@/lib/portfolio";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About & Education",
      "Meet Anubhab Kundu, an MBA student at Lovely Professional University with an agricultural background and a focus on operations and supply chain management.",
    ),
  component: About,
});
function About() {
  return (
    <>
      <PageIntro
        kicker="The person behind the ambition"
        title="Rooted in learning. Focused on impact."
        description="I’m Anubhab Kundu — a motivated MBA student at Lovely Professional University, bringing an agricultural foundation and a people-first perspective to logistics and operations."
      />
      <section className="section page-container about-preview">
        <div>
          <div className="section-kicker">My perspective</div>
          <h2 className="section-heading">
            Good operations start
            <br />
            with understanding.
          </h2>
        </div>
        <div className="about-copy">
          <p>
            My journey from agriculture to management has taught me to look closely, ask better
            questions and understand the people behind every process. Field projects with farmers
            and exposure to tea-estate operations made business systems tangible.
          </p>
          <p>
            I’m developing my strengths in communication, negotiation, team management and
            leadership, while applying critical thinking and analytical problem-solving to
            real-world challenges.
          </p>
          <p>
            My direction is clear: contribute to efficient business operations and resilient supply
            chain systems, while continuing to learn from experienced teams.
          </p>
        </div>
      </section>
      <section className="section bg-muted">
        <div className="page-container">
          <div className="section-kicker">Education</div>
          <h2 className="section-heading mb-10">A foundation to build on.</h2>
          <Timeline items={education} />
        </div>
      </section>
      <section className="section page-container">
        <div className="section-kicker">Skills & strengths</div>
        <h2 className="section-heading">People. Processes. Perspective.</h2>
        <div className="skill-grid">
          {skills.map((s) => (
            <div className="skill-group" key={s.title}>
              <h3>{s.title}</h3>
              <div className="skill-tags">
                {s.items.map((i) => (
                  <span key={i}>{i}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <ConnectBand />
    </>
  );
}

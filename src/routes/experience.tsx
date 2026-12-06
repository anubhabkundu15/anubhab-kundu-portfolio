import { createFileRoute } from "@tanstack/react-router";
import { ConnectBand, PageIntro, Timeline } from "@/components/portfolio/content";
import { experience, pageHead } from "@/lib/portfolio";
export const Route = createFileRoute("/experience")({
  head: () =>
    pageHead(
      "Experience & Internships",
      "Explore Anubhab Kundu’s tea-estate internship, agricultural live projects and festival coordination experience.",
    ),
  component: Experience,
});
function Experience() {
  return (
    <>
      <PageIntro
        kicker="Experience & internships"
        title="Learning beyond the classroom."
        description="From factory processes to conversations in the field, practical experiences have shaped how I think about people, coordination and operations."
      />
      <section className="section page-container">
        <Timeline items={experience} />
      </section>
      <ConnectBand />
    </>
  );
}

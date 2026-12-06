import { createFileRoute } from "@tanstack/react-router";
import { ConnectBand, PageIntro, ProjectCards } from "@/components/portfolio/content";
import { pageHead } from "@/lib/portfolio";
export const Route = createFileRoute("/projects/")({
  head: () =>
    pageHead(
      "Selected Projects",
      "Discover Anubhab Kundu’s research in steel-plant operations, agricultural fieldwork and business finance.",
    ),
  component: Projects,
});
function Projects() {
  return (
    <>
      <PageIntro
        kicker="Selected work"
        title="Real questions. Practical perspectives."
        description="Academic research and live projects connecting classroom learning with operations, finance and community challenges."
      />
      <section className="section page-container">
        <ProjectCards />
      </section>
      <ConnectBand />
    </>
  );
}

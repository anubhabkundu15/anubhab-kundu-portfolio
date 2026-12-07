import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { PageIntro, ConnectBand } from "@/components/portfolio/content";
import { pageHead, projects } from "@/lib/portfolio";
export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => {
    const head = pageHead(
      loaderData?.title ?? "Project unavailable",
      loaderData?.description ?? "Explore the research projects of Anubhab Kundu.",
    );
    if (loaderData?.image?.startsWith("https://")) {
      head.meta.push(
        { property: "og:image", content: loaderData.image },
        { name: "twitter:image", content: loaderData.image },
      );
    }
    return head;
  },
  component: Project,
});
function Project() {
  const p = Route.useLoaderData();
  return (
    <>
      <PageIntro kicker={p.category} title={p.title} description={p.description} />
      <section className="section page-container">
        {p.image && (
          <img
            className="project-detail-cover"
            src={p.image}
            alt={p.alt ?? "Illustrative photograph representing the project’s industry"}
          />
        )}
        <div className="project-detail-body">
          <div>
            <div className="section-kicker">Project context</div>
            <p>{p.organization}</p>
            <p>{p.type}</p>
            <p className="mt-5 text-xs">
              {p.image ? "Illustrative industry photography." : "Academic research."}
            </p>
          </div>
          <div>
            <h2>Project overview</h2>
            <p>{p.overview}</p>
            <h2 className="mt-8">Areas of focus</h2>
            <ul>
              {p.focus.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <Link className="text-link mt-8" to="/" hash="projects">
              <ArrowLeft size={16} /> All projects
            </Link>
          </div>
        </div>
      </section>
      <ConnectBand />
    </>
  );
}

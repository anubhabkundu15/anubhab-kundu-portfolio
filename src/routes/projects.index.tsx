import { createFileRoute, Navigate } from "@tanstack/react-router";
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
  return <Navigate to="/" hash="projects" replace />;
}

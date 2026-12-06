import { createFileRoute, Navigate } from "@tanstack/react-router";
import { pageHead } from "@/lib/portfolio";
export const Route = createFileRoute("/experience")({
  head: () =>
    pageHead(
      "Experience & Internships",
      "Explore Anubhab Kundu’s tea-estate internship, agricultural live projects and festival coordination experience.",
    ),
  component: Experience,
});
function Experience() {
  return <Navigate to="/" hash="experience" replace />;
}

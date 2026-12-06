import { createFileRoute, Navigate } from "@tanstack/react-router";
import { pageHead } from "@/lib/portfolio";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About & Education",
      "Meet Anubhab Kundu, an MBA student at Lovely Professional University with an agricultural background and a focus on operations and supply chain management.",
    ),
  component: About,
});
function About() {
  return <Navigate to="/" hash="about" replace />;
}

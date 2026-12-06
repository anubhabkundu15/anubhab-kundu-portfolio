import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CvButton, PageIntro } from "@/components/portfolio/content";
import { pageHead } from "@/lib/portfolio";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Let’s Connect",
      "Connect with Anubhab Kundu about opportunities in operations, logistics and supply chain management.",
    ),
  component: Contact,
});
function Contact() {
  const [status, setStatus] = useState("");
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("Message not sent. The contact email is being added; please check back soon.");
  }
  return (
    <>
      <PageIntro
        kicker="Let’s connect"
        title="The next opportunity starts with a conversation."
        description="Recruiters, employers and professionals in operations and supply chain — I’d welcome the opportunity to connect, learn and explore how I could contribute to your team."
      />
      <section className="section page-container contact-layout">
        <div>
          <div className="section-kicker">Contact details</div>
          <div className="contact-detail">
            <label>Email</label>
            <p>Professional email to be added</p>
          </div>
          <div className="contact-detail">
            <label>LinkedIn</label>
            <p>Profile link to be added</p>
          </div>
          <div className="contact-detail">
            <label>Phone</label>
            <p>Phone number to be added</p>
          </div>
          <div className="contact-detail">
            <label>Location</label>
            <p>City and state to be added</p>
          </div>
          <div className="mt-8">
            <CvButton />
          </div>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <div>
            <label htmlFor="name">Your name</label>
            <input
              id="name"
              name="name"
              required
              autoComplete="name"
              placeholder="Full name"
              maxLength={100}
            />
          </div>
          <div>
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
            />
          </div>
          <div>
            <label htmlFor="organization">
              Organization <span className="text-muted-foreground">(optional)</span>
            </label>
            <input
              id="organization"
              name="organization"
              autoComplete="organization"
              placeholder="Company or institution"
            />
          </div>
          <div>
            <label htmlFor="message">Your message</label>
            <textarea
              id="message"
              name="message"
              required
              minLength={10}
              maxLength={5000}
              placeholder="I’d love to hear about the opportunity you have in mind."
            />
          </div>
          <Button type="submit" className="justify-between h-12">
            Send message <ArrowUpRight />
          </Button>
          <p className="form-status" role="status">
            {status || "Message delivery will be available once the contact email is confirmed."}
          </p>
        </form>
      </section>
    </>
  );
}

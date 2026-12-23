import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CvButton, PageIntro } from "@/components/portfolio/content";
import { contact, pageHead } from "@/lib/portfolio";
import { handleFromUrl, whatsappDisplay } from "@/components/portfolio/social";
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
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setSending(true);
    setStatus("");
    setSent(false);

    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      organization: String(data.get("organization") ?? ""),
      message: String(data.get("message") ?? ""),
      website: String(data.get("website") ?? ""),
    };

    try {
      const response = await fetch(
        `${import.meta.env["VITE_CONTACT_ORIGIN"] ?? ""}/api/public/contact`,
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const body = (await response.json().catch(() => ({}))) as { error?: unknown };
      if (!response.ok) {
        setStatus(
          typeof body.error === "string"
            ? body.error
            : "Your message could not be sent. Please try again.",
        );
        return;
      }
      setSent(true);
      setStatus("Thanks — your message has been received.");
      form.reset();
    } catch {
      setStatus("Your message could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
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
            <p>
              <a className="text-link" href={`mailto:${contact.email}`}>
                {contact.email} <ArrowUpRight size={14} />
              </a>
            </p>
          </div>
          <div className="contact-detail">
            <label>LinkedIn</label>
            <p>
              <a
                className="text-link"
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                /in/anubhab-kundu-ak47 <ArrowUpRight size={14} />
              </a>
            </p>
          </div>
          {contact.instagram && (
            <div className="contact-detail">
              <label>Instagram</label>
              <p>
                <a
                  className="text-link"
                  href={contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @{handleFromUrl(contact.instagram)} <ArrowUpRight size={14} />
                </a>
              </p>
            </div>
          )}
          {contact.whatsapp && (
            <div className="contact-detail">
              <label>WhatsApp</label>
              <p>
                <a
                  className="text-link"
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {whatsappDisplay(contact.whatsapp)} <ArrowUpRight size={14} />
                </a>
              </p>
            </div>
          )}
          <div className="contact-detail">
            <label>Phone</label>
            <p>{contact.phone ?? "Phone number to be added"}</p>
          </div>
          <div className="contact-detail">
            <label>Location</label>
            <p>{contact.location ?? "City and state to be added"}</p>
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
          <div aria-hidden="true" style={honeypotStyle}>
            <label htmlFor="website">Website</label>
            <input id="website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <Button type="submit" className="justify-between h-12" disabled={sending}>
            {sending ? "Sending…" : "Send message"} <ArrowUpRight />
          </Button>
          <p className="form-status" role="status">
            {status ||
              (sent
                ? "Prefer email? Write to " + contact.email + "."
                : "Your message is saved and shown to Anubhab in the site’s database.")}
          </p>
        </form>
      </section>
    </>
  );
}
const honeypotStyle = {
  position: "absolute",
  left: "-9999px",
  top: 0,
  width: 1,
  height: 1,
  overflow: "hidden",
} as const;

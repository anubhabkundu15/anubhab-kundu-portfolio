import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Linkedin, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contact } from "@/lib/portfolio";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/experience", label: "Experience" },
  { to: "/projects", label: "Projects" },
] as const;
export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <header className="site-header">
      <div className="page-container header-inner">
        <Link to="/" className="wordmark" aria-label="Anubhab Kundu home">
          <span className="brand-symbol">
            a<span>k</span>
            <i />
          </span>
          <span>
            Anubhab Kundu<span className="brand-caption">OPERATIONS & SUPPLY CHAIN</span>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={pathname === l.to ? "nav-link active" : "nav-link"}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        {contact.linkedin && (
          <a
            className="header-social"
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Anubhab Kundu on LinkedIn"
          >
            <Linkedin size={18} />
          </a>
        )}
        <Button asChild variant="outline" className="header-contact">
          <Link to="/contact">
            Let’s connect <ArrowUpRight />
          </Link>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link to="/contact" onClick={() => setOpen(false)}>
            Let’s connect <ArrowUpRight size={16} />
          </Link>
        </nav>
      )}
    </header>
  );
}
export function Footer() {
  return (
    <footer className="site-footer page-container">
      <Link to="/" className="footer-name">
        Anubhab Kundu
        <span className="accent-dot" />
      </Link>
      <p>Learning with purpose. Leading with potential.</p>
      <div className="footer-links">
        <a className="footer-email" href={`mailto:${contact.email}`}>
          {contact.email}
        </a>
        {contact.linkedin && (
          <a
            className="footer-email"
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin size={11} /> LinkedIn
          </a>
        )}
      </div>
      <span>© {new Date().getFullYear()} Anubhab Kundu</span>
    </footer>
  );
}

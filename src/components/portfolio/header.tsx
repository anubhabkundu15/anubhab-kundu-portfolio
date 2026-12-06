import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contact } from "@/lib/portfolio";
import { socialLinks } from "@/components/portfolio/social";
import { ThemeToggle } from "@/components/portfolio/theme-toggle";

const links = [
  { hash: "home", label: "Home" },
  { hash: "about", label: "About" },
  { hash: "experience", label: "Experience" },
  { hash: "projects", label: "Projects" },
] as const;
export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const hash = useRouterState({ select: (s) => s.location.hash });
  const [visibleSection, setVisibleSection] = useState("home");

  useEffect(() => {
    if (pathname !== "/") return;
    let frame = 0;
    const updateSection = () => {
      frame = 0;
      const headerBottom = document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 96;
      let current: string = "home";
      for (const link of links) {
        const section = document.getElementById(link.hash);
        if (section && section.getBoundingClientRect().top <= headerBottom + 40) {
          current = link.hash;
        }
      }
      setVisibleSection(current);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateSection);
    };
    updateSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.cancelAnimationFrame(frame);
    };
  }, [pathname, hash]);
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
              key={l.hash}
              to="/"
              hash={l.hash}
              activeOptions={{ exact: true, includeHash: true }}
              activeProps={{ className: "", "aria-current": visibleSection === l.hash ? "location" : false }}
              aria-current={pathname === "/" && visibleSection === l.hash ? "location" : undefined}
              className={pathname === "/" && visibleSection === l.hash ? "nav-link active" : "nav-link"}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="header-socials">
          {socialLinks.map(({ key, label, href, Icon }) => (
            <a
              key={key}
              className="header-social"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Anubhab Kundu on ${label}`}
            >
              <Icon size={18} />
            </a>
          ))}
          <ThemeToggle />
        </div>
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
            <Link key={l.hash} to="/" hash={l.hash} onClick={() => setOpen(false)}>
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
        {socialLinks.map(({ key, label, href, Icon }) => (
          <a
            key={key}
            className="footer-email"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon size={11} /> {label}
          </a>
        ))}
      </div>
      <span>© {new Date().getFullYear()} Anubhab Kundu</span>
    </footer>
  );
}

import { Link } from "@tanstack/react-router";
import { AlertTriangle } from "lucide-react";
import logo from "@/assets/ibasho-logo.svg";

const links = [
  { href: "#how", label: "How it works" },
  { href: "#coverage", label: "What we cover" },
  { href: "#inside", label: "Inside Ibasho" },
  { href: "#plans", label: "Plans" },
];

export function Header({
  showSOS = false,
  hideContact = false,
}: {
  showSOS?: boolean;
  hideContact?: boolean;
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Ibasho" className="h-8 w-auto" />
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {showSOS && (
            <Link
              to="/urgency"
              className="hidden items-center gap-1.5 rounded-full border border-destructive/40 bg-destructive/5 px-3 py-2 text-xs font-semibold text-destructive transition-colors hover:bg-destructive/10 sm:inline-flex"
            >
              <AlertTriangle className="h-3.5 w-3.5" />
              Parent fell recently?
            </Link>
          )}
          {!hideContact && (
            <a
              href="#contact"
              className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary-dark"
            >
              Talk to an expert
            </a>
          )}
        </div>
      </div>
    </header>
  );
}

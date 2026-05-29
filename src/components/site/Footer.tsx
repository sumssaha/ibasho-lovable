import logo from "@/assets/ibasho-logo.svg";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-card/60">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              About Ibasho
            </p>
            <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
              Your on-the-ground expert team, thousands of miles closer.
            </h3>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
              Ibasho is India&apos;s first professional home safety service
              designed for NRI and remote Indian families. When your parent
              has a fall — or shows high fall risk — we become your
              on-the-ground team to ensure their home is safe and they regain
              their independence.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 lg:items-end">
            <img src={logo} alt="Ibasho" className="h-8 w-auto" />
            <span className="text-sm text-muted-foreground">
              Home safety for the parents you love.
            </span>
            <a
              href="#contact"
              className="mt-2 inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary-dark"
            >
              Talk to an expert
            </a>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border/60 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Ibasho. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Serving cities across India · Built for families abroad
          </p>
        </div>
      </div>
    </footer>
  );
}

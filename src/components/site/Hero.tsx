import hero from "@/assets/urgency-hero.jpg";
import { ShieldCheck, Phone } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <ShieldCheck className="h-3.5 w-3.5" />
            For NRI & remote Indian families
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Prevent the second fall by making your home{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-primary">safe</span>
              <span className="absolute inset-x-0 bottom-1 -z-0 h-3 bg-accent/40" />
            </span>
            .
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            When your parent falls, the first 48 hours are about medical care.
            The next 48 hours are about ensuring it never happens again.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-7 text-base font-semibold text-accent-foreground shadow-lg shadow-accent/25 transition-all hover:-translate-y-0.5 hover:shadow-xl"
            >
              <Phone className="h-4 w-4" />
              Talk to a home safety expert
            </a>
            <a
              href="#how"
              className="inline-flex h-12 items-center rounded-full border border-border bg-background px-6 text-sm font-semibold text-foreground hover:border-primary hover:text-primary"
            >
              See how it works
            </a>
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-primary/15 via-accent/10 to-sand/15 blur-2xl" />
          <div className="relative overflow-hidden rounded-3xl border border-border/60 shadow-2xl">
            <img
              src={hero}
              alt="Adult son on a video call with his elderly mother in her Indian home"
              width={1536}
              height={1024}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-border/60 bg-card p-4 shadow-xl sm:block">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Audit completed</p>
                <p className="text-sm font-semibold">50+ safety checkpoints</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import about from "@/assets/about.jpg";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="relative order-2 lg:order-1">
          <div className="overflow-hidden rounded-3xl border border-border/60 shadow-xl">
            <img
              src={about}
              alt="Ibasho safety expert performing a home walkthrough audit"
              width={1280}
              height={960}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Who we are
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Your on-the-ground expert team, thousands of miles closer.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Ibasho is India&apos;s first professional home modification service
            designed specifically for NRI and remote Indian families. We
            understand the unique burden of caring for elderly parents from
            thousands of miles away.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            When your parent has a fall — or shows high fall risk — we become
            your on-the-ground team to ensure their home is safe and they regain
            their independence.
          </p>
        </div>
      </div>
    </section>
  );
}

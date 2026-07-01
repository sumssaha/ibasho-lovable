import assessment from "@/assets/process-assessment.jpg";
import recommendations from "@/assets/process-recommendations.jpg";
import installation from "@/assets/process-installation.jpg";
import followup from "@/assets/process-followup.jpg";

const steps = [
  {
    img: assessment,
    alt: "Expert auditing an Indian senior's bedroom",
    title: "On-site home safety audit",
  },
  {
    img: recommendations,
    alt: "Home safety plan on a table",
    title: "Personalised safety plan",
  },
  {
    img: installation,
    alt: "Installer fitting a grab bar",
    title: "Professional installation in 3 days",
  },
  {
    img: followup,
    alt: "Elderly woman with her caretaker",
    title: "Comfort follow-up visit",
  },
];

export function Process() {
  return (
    <section id="how" className="bg-card/60 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            From first call to a safer home, in four clear steps.
          </h2>
        </div>

        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-background transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={s.img}
                  alt={s.alt}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 inline-flex h-8 items-center rounded-full bg-primary px-3 text-xs font-bold text-primary-foreground">
                  Step {i + 1}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-base font-semibold leading-snug">
                  {s.title}
                </h3>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex h-12 items-center rounded-full bg-primary px-7 text-base font-semibold text-primary-foreground shadow-md transition-all hover:bg-primary-dark"
          >
            Schedule the free initial consultation
          </a>
        </div>
      </div>
    </section>
  );
}

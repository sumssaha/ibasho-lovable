import { Hammer, CalendarCheck, Building2, ReceiptText } from "lucide-react";

const items = [
  {
    icon: Hammer,
    title: "Fall-proofing without structural changes",
    body: "No civil work, no breaking walls. Modifications that respect your home as it is.",
  },
  {
    icon: CalendarCheck,
    title: "3-day installation guarantee",
    body: "We complete the installation work within 3 days. No follow up required.",
  },
  {
    icon: Building2,
    title: "Apartment & renter safe",
    body: "Designed for Indian apartments and rented homes — fully reversible when needed.",
  },
  {
    icon: ReceiptText,
    title: "No hidden costs",
    body: "One transparent quote covering assessment, products, installation and warranty.",
  },
];

export function WhyChoose() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Why Ibasho
        </p>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
          Why choose Ibasho for home safety?
        </h2>
      </div>

      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, body }) => (
          <li
            key={title}
            className="group rounded-3xl border border-border/70 bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-lg font-semibold leading-snug">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {body}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

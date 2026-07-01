import expert from "@/assets/expert.jpg";
import bathroom from "@/assets/bathroom.jpg";
import livingroom from "@/assets/cover-livingroom.jpg";
import kitchen from "@/assets/cover-kitchen.jpg";
import lighting from "@/assets/cover-lighting.jpg";
import hazards from "@/assets/cover-hazards.jpg";
import labeling from "@/assets/cover-labeling.jpg";

const items = [
  {
    img: bathroom,
    alt: "Safer modified Indian bathroom",
    title: "Fall-proofing the bathroom",
  },
  {
    img: livingroom,
    alt: "Safe Indian living room",
    title: "Fall-proofing the living room",
  },
  {
    img: kitchen,
    alt: "Safe Indian kitchen",
    title: "Fall-proofing & safety in the kitchen",
  },
  {
    img: lighting,
    alt: "Warm hallway floor lighting",
    title: "Improving lighting",
  },
  {
    img: hazards,
    alt: "Clear safe pathway",
    title: "Removing hazards for safe movement",
  },
  {
    img: labeling,
    alt: "Colour-coded way-finding and anti-scalding tap",
    title:
      "Specific needs: For ex — colour coded way-finding, anti-scalding technology",
  },
];

export function Coverage() {
  return (
    <section id="coverage" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          What we cover
        </p>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl text-balance">
          Complete fall-proofing for every room your parent uses daily.
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          We assess 50+ specific fall hazards and tailor each modification to
          your parent&apos;s health, mobility and daily routine.
        </p>
      </div>

      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ img, alt, title }) => (
          <li
            key={title}
            className="group overflow-hidden rounded-2xl border border-border/70 bg-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={img}
                alt={alt}
                width={800}
                height={600}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5">
              <h3 className="text-base font-semibold leading-snug">{title}</h3>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex items-center gap-5 rounded-2xl border border-primary/20 bg-primary/5 p-6">
        <img
          src={expert}
          alt="Ibasho safety expert"
          width={80}
          height={80}
          className="h-20 w-20 shrink-0 rounded-full border-2 border-primary/30 object-cover shadow-sm"
        />
        <p className="text-base leading-relaxed text-deep">
          You receive detailed photos, a video walkthrough, and specific
          explanations for every recommendation — so you&apos;ll know exactly
          why each modification matters for your parent&apos;s health.
        </p>
      </div>
    </section>
  );
}

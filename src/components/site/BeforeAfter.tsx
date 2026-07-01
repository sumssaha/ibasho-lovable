import bathroom from "@/assets/bathroom.jpg";
import hallway from "@/assets/hallway.jpg";
import bedroom from "@/assets/bedroom.jpg";
import { AlertTriangle, ShieldCheck } from "lucide-react";

type Showcase = {
  id: string;
  title: string;
  stat: string;
  description: string;
  image: string;
  before: string[];
  after: string[];
};

const showcases: Showcase[] = [
  {
    id: "bathroom",
    title: "Making bathrooms safe",
    stat: "60% of falls happen in bathrooms",
    description:
      "The bathroom is the single most hazardous room. We engineer it for grip, balance and clear sight.",
    image: bathroom,
    before: [
      "Wet, slippery marble floor",
      "No grab points",
      "No mobility support",
      "Poor lighting",
      "Low-contrast environment",
    ],
    after: [
      "Anti-slip floor coating",
      "Drainage improvement to prevent water logging",
      "Grab bars sized to your parent",
      "Comfortable, glare-free lighting",
      "Improved visual contrast",
    ],
  },
  {
    id: "hallway",
    title: "Hallways & stairs",
    stat: "Reduces fall risk by up to 60%",
    description:
      "The second most common fall area — and one that quietly restricts a parent's movement day after day.",
    image: hallway,
    before: [
      "Clutter and obstacles",
      "Poor lighting day & night",
      "No handrail",
      "Loose rugs",
      "Narrow spaces",
      "Low-friction stairs",
    ],
    after: [
      "Clear pathways",
      "Secured rugs",
      "Smart pathway lighting",
      "Handrails at the right height",
      "High-traction stair coverings",
    ],
  },
  {
    id: "bedroom",
    title: "Safe, relaxing bedrooms",
    stat: "Night falls start here",
    description:
      "Falls at night often happen in the bedroom — or on the path between bed, bathroom and kitchen.",
    image: bedroom,
    before: [
      "High bed, difficult entry/exit",
      "No bedside support",
      "Dark route to bathroom",
      "Tripping hazards: loose rugs",
    ],
    after: [
      "Lower bed with handheld support",
      "Bedside support within easy reach",
      "Lit pathway to bathroom",
      "Clear floor, non-slip flooring",
    ],
  },
];

export function BeforeAfter() {
  return (
    <section id="showcase" className="bg-card/60 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Before / after
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl text-balance">
            Your parent&apos;s home — not just safe, Ibasho safe.
          </h2>
        </div>

        <div className="mt-14 space-y-20">
          {showcases.map((s, idx) => (
            <article
              key={s.id}
              className="grid items-center gap-10 lg:grid-cols-2"
            >
              <div className={`relative ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="overflow-hidden rounded-3xl border border-border/60 shadow-xl">
                  <img
                    src={s.image}
                    alt={s.title}
                    width={1280}
                    height={896}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-5 left-6 rounded-full bg-accent px-4 py-2 text-xs font-bold uppercase tracking-wider text-accent-foreground shadow-lg">
                  {s.stat}
                </div>
              </div>

              <div className={idx % 2 === 1 ? "lg:order-1" : ""}>
                <h3 className="text-2xl font-bold sm:text-3xl">{s.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {s.description}
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-destructive/20 bg-destructive/5 p-5">
                    <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-destructive">
                      <AlertTriangle className="h-4 w-4" /> Before
                    </div>
                    <ul className="mt-3 space-y-2">
                      {s.before.map((b, i) => (
                        <li
                          key={b}
                          className="flex gap-2 text-sm text-foreground"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-destructive/20 text-[10px] font-bold text-destructive">
                            {i + 1}
                          </span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5">
                    <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary">
                      <ShieldCheck className="h-4 w-4" /> Ibasho safe
                    </div>
                    <ul className="mt-3 space-y-2">
                      {s.after.map((a, i) => (
                        <li
                          key={a}
                          className="flex gap-2 text-sm text-foreground"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/20 text-[10px] font-bold text-primary">
                            {i + 1}
                          </span>
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

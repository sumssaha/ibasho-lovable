import { Globe2, ClipboardCheck, BadgeCheck, Wrench } from "lucide-react";

const items = [
  { icon: Globe2, label: "Trusted by Indian & NRI families" },
  { icon: ClipboardCheck, label: "50+ point safety audit" },
  { icon: BadgeCheck, label: "Certified safety products" },
  { icon: Wrench, label: "Global installation standards" },
];

export function TrustStrip() {
  return (
    <section className="border-y border-border/60 bg-card/60">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4">
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-3">
            <Icon className="h-6 w-6 shrink-0 text-primary" />
            <span className="text-sm font-medium text-foreground">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

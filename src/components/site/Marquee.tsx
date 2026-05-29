import { Sparkles } from "lucide-react";

export function Marquee() {
  return (
    <div className="border-y border-accent/40 bg-accent text-accent-foreground">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2.5 text-center text-sm font-semibold uppercase tracking-wider">
        <Sparkles className="h-3.5 w-3.5 shrink-0" />
        <span>Launch offer: Fall proof your 2BHK at ₹50,000</span>
      </div>
    </div>
  );
}

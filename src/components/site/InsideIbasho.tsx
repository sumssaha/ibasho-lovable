import { useState } from "react";
import {
  Droplets,
  AlertOctagon,
  Brain,
  Lightbulb,
  Footprints,
  HeartPulse,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import bathroom from "@/assets/bathroom.jpg";
import hazards from "@/assets/cover-hazards.jpg";
import about from "@/assets/about.jpg";
import lighting from "@/assets/cover-lighting.jpg";
import installation from "@/assets/process-installation.jpg";
import followup from "@/assets/process-followup.jpg";

type Article = {
  img: string;
  icon: LucideIcon;
  tag: string;
  title: string;
  excerpt: string;
  body: string[];
};

const articles: Article[] = [
  {
    img: bathroom,
    icon: Droplets,
    tag: "Bathroom safety",
    title: "How bathroom anti-skid solutions are applied",
    excerpt:
      "From acid-etch anti-skid treatments to certified non-slip tiles — the materials, the process, and why most Indian bathrooms fail safety standards.",
    body: [
      "Most Indian bathrooms use glossy ceramic or marble tiles that become dangerously slick when wet. A simple water splash can reduce friction to levels that no elderly foot can grip.",
      "We use one of two professional approaches. First, an acid-etch anti-skid treatment that micro-textures the existing tile surface — invisible to the eye but dramatically increases wet-floor traction. The treatment lasts 4–5 years and does not change the look of your bathroom.",
      "Second, where tiles are too damaged or smooth for treatment, we install certified R10 / R11 non-slip tiles or a sealed anti-slip coating. Each surface is tested with a pendulum slip-resistance test before we sign off.",
      "Alongside flooring, we also fix drainage slopes, add wall-mounted grab bars at scientifically validated heights, and ensure no standing water pools near the shower or WC area.",
    ],
  },
  {
    img: hazards,
    icon: AlertOctagon,
    tag: "Home audit",
    title: "Known fall risks in Indian homes",
    excerpt:
      "Wet bathroom floors, unmarked level changes, loose dhurries, missing handrails on stairs — the seven hazards we see in 9 out of 10 homes.",
    body: [
      "Across hundreds of audits, the same hazards repeat in Indian homes. Wet bathroom floors top the list, but they are only one of seven recurring risks.",
      "Unmarked level changes between rooms (the classic 2-inch step into a balcony or puja room), loose dhurries and rugs on smooth floors, and missing handrails on internal stairs cause the majority of indoor falls.",
      "Poor night-time lighting on the route between the bedroom and bathroom is responsible for most 3 AM accidents. Add to this low-contrast environments where the floor, wall and skirting blend into one, and elderly eyes simply cannot judge depth.",
      "Clutter on walking paths, cluttered storage above shoulder height (forcing dangerous reaches), and slippery footwear used indoors complete the list. Most of these are fixed in a day with the right products and a trained eye.",
    ],
  },
  {
    img: about,
    icon: Brain,
    tag: "Dementia care",
    title: "Making a home safe for dementia patients",
    excerpt:
      "Contrast cues, way-finding, door alarms, controlled access to kitchens — design patterns that reduce wandering, confusion and falls.",
    body: [
      "Dementia changes how a person perceives their home. Familiar rooms become disorienting; depth perception weakens; and the urge to wander, especially at night, increases dramatically.",
      "We use high-contrast visual cues — coloured toilet seats, contrasting plate edges, painted door frames — to help the patient locate critical objects without confusion.",
      "Way-finding is the next layer. Pictogram signs on doors, lit pathways at floor level, and consistent positioning of furniture all reduce the cognitive load of moving around the home.",
      "For safety, we install discreet door alarms on exits, child-style locks on the kitchen and balcony, and remove or secure hazardous appliances. The goal is always dignified independence — never an institutional feel.",
    ],
  },
  {
    img: lighting,
    icon: Lightbulb,
    tag: "Lighting",
    title: "Why night-time lighting prevents most bedroom falls",
    excerpt:
      "Motion-activated pathways, lux levels for ageing eyes, and the simple ₹500 upgrade that prevents most 3 AM bathroom accidents.",
    body: [
      "After age 60, the eye requires 3–4 times more light than at age 20 to see the same scene. Most Indian bedrooms are lit for younger eyes, which is why night-time bathroom trips are so dangerous.",
      "Our standard upgrade is a motion-activated floor pathway — warm low-glare LEDs that switch on automatically when a foot touches the floor, lighting the route from bed to bathroom without disturbing sleep.",
      "We also recommend bedside touch lamps, a permanently lit night light inside the bathroom, and elimination of dark thresholds at doorways. Total cost: often under ₹2,000 for a whole bedroom.",
      "These small changes alone reduce night-time fall risk by an estimated 40% — and they cost less than one emergency-room visit.",
    ],
  },
  {
    img: installation,
    icon: Footprints,
    tag: "Mobility",
    title: "Grab bars vs. handrails — what to install where",
    excerpt:
      "Load ratings, placement geometry, and the difference between cosmetic suction bars and structurally anchored fixtures that actually save lives.",
    body: [
      "Suction-cup grab bars sold online give a false sense of safety. They are not rated for the dynamic load of a person catching their balance, and they regularly fail when needed most.",
      "Real grab bars are anchored into wall studs or solid masonry, rated for 250+ kg of pull-out force, and positioned at validated heights and angles for the user's height and dominant hand.",
      "Handrails, by contrast, run continuously along corridors and stairs. They give the elderly user a constant point of support, not just an emergency catch.",
      "We use stainless-steel ISO-certified fixtures, install with chemical anchors where needed, and test every bar at 100 kg pull-load before handover.",
    ],
  },
  {
    img: followup,
    icon: HeartPulse,
    tag: "Recovery",
    title: "Post-fall recovery: home setup in the first 2 weeks",
    excerpt:
      "Hospital bed positioning, bathroom workflow, caregiver routes — how to set up a recovering parent's home for safe, dignified independence.",
    body: [
      "The two weeks after a parent returns home from hospital are the most fragile. Re-injury risk peaks here, and the home setup either supports recovery or undermines it.",
      "We position the hospital bed for easy caregiver access on both sides, with a bedside commode or accessible bathroom within 5 metres. Clear sight lines to a window and natural light support recovery.",
      "Bathroom workflow is re-designed: shower seat, hand-held shower, grab bars at three positions (entry, seat, WC), and anti-skid flooring. Every transfer is rehearsed with the caregiver.",
      "Finally, we map caregiver routes — where they sleep, how they hear the patient at night, where supplies are stored. The result is a home that helps your parent regain independence on schedule, not one that quietly slows them down.",
    ],
  },
];

export function InsideIbasho() {
  const [open, setOpen] = useState<Article | null>(null);
  return (
    <section id="inside" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Inside Ibasho
        </p>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl text-balance">
          Field notes from making Indian homes safer.
        </h2>
        <p className="mt-4 text-muted-foreground">
          Plain-language guides from our auditors and installers — what we see,
          what works, and what we wish more families knew.
        </p>
      </div>

      <Carousel opts={{ align: "start", loop: true }} className="mt-12 px-12">
        <CarouselContent className="-ml-4">
          {articles.map((a) => {
            const Icon = a.icon;
            return (
              <CarouselItem
                key={a.title}
                className="pl-4 md:basis-1/2 lg:basis-1/3"
              >
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border/60 bg-card shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={a.img}
                      alt={a.title}
                      width={800}
                      height={500}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {a.tag}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold leading-snug">
                      {a.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {a.excerpt}
                    </p>
                    <button
                      type="button"
                      onClick={() => setOpen(a)}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                    >
                      Read more
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </article>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious className="left-0" />
        <CarouselNext className="right-0" />
      </Carousel>

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-2xl p-0 overflow-hidden">
          {open && (
            <>
              <div className="aspect-[16/8] overflow-hidden">
                <img
                  src={open.img}
                  alt={open.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <ScrollArea className="max-h-[60vh] p-6 sm:p-8">
                <DialogHeader>
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {open.tag}
                  </p>
                  <DialogTitle className="mt-2 text-2xl font-bold leading-snug">
                    {open.title}
                  </DialogTitle>
                  <DialogDescription className="text-base text-muted-foreground">
                    {open.excerpt}
                  </DialogDescription>
                </DialogHeader>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-foreground">
                  {open.body.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </ScrollArea>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

import {
  BarChart3,
  CheckSquare,
  FileText,
  FolderKanban,
  Users,
  UsersRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

// The shape of one feature. TypeScript will warn you if an item is missing a field.
type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
  isLive: boolean;
};

// The data. Written once, outside the component, because it never changes.
const FEATURES: Feature[] = [
  {
    title: "Clients",
    description:
      "Keep every client's details, status and history in one place.",
    icon: Users,
    isLive: true,
  },
  {
    title: "Projects",
    description: "Plan, track and deliver client projects on time.",
    icon: FolderKanban,
    isLive: false,
  },
  {
    title: "Tasks",
    description:
      "Break projects into tasks with due dates and track what's done.",
    icon: CheckSquare,
    isLive: false,
  },
  {
    title: "Invoices",
    description: "Create professional invoices and see which ones are paid.",
    icon: FileText,
    isLive: false,
  },
  {
    title: "Team",
    description: "Invite teammates and decide who can see and change what.",
    icon: UsersRound,
    isLive: false,
  },
  {
    title: "Reports",
    description: "See revenue and project progress at a glance.",
    icon: BarChart3,
    isLive: false,
  },
];

export function Features() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight">
          Everything you need to run your business
        </h2>
        <p className="mt-3 text-muted-foreground">
          Client management is live today. More modules are on the way.
        </p>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => {
          // A component must start with a capital letter,
          // so we copy the icon into a capitalised variable before using it as a tag.
          const Icon = feature.icon;

          return (
            // Add key={...} to this div. Which field of feature is unique?
            <div className="rounded-xl border bg-card p-6" key={feature.title}>
              <div className="flex items-center justify-between">
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                {feature.isLive ? (
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700">
                    Live
                  </span>
                ) : (
                  <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                    Coming soon
                  </span>
                )}
              </div>

              <h3 className="mt-4 font-semibold">{feature.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

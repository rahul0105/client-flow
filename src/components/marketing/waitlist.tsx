import { buttonVariants } from "@/components/ui/button";

const WAITLIST_URL = "https://tally.so/r/QorOxp";

export function Waitlist() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="rounded-2xl border bg-primary/5 px-6 py-12 text-center">
        <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
          Coming soon
        </span>

        <h2 className="mt-4 text-3xl font-bold tracking-tight">
          Projects and Invoices are next
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Join the waitlist and get an email when they launch. No spam, just one
          message when it&apos;s ready.
        </p>
        <a
          href={WAITLIST_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`${buttonVariants()} mt-6`}
        >
          Join the waitlist
        </a>
      </div>
    </section>
  );
}

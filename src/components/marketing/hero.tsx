import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { DemoLoginButton } from "@/components/auth/demo-login-button";

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 lg:grid-cols-[2fr_3fr] lg:py-24">
      {/* Left column: text and buttons */}
      <div>
        {/* Small pill above the headline */}
        <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
          <span className="rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-semibold uppercase text-primary-foreground">
            Beta
          </span>
          All-in-one business management
        </span>

        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
          Manage Clients.
          <br />
          Deliver Projects.
          <br />
          Grow Faster.
        </h1>

        <p className="mt-6 max-w-md text-lg text-muted-foreground">
          ClientFlow helps freelancers, agencies and small businesses keep every
          client in one organised place. Client management is live today, with
          projects, tasks and invoices coming next.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/register" className={buttonVariants()}>
            Get started
          </Link>

          {/* This is the same button as on the login page. We reuse it. */}
          <DemoLoginButton />
        </div>
      </div>

      {/* Right column: the screenshot */}
      <div className="overflow-hidden rounded-xl border bg-card shadow-xl">
        <Image
          src="/landing/dashboard.png"
          alt="ClientFlow clients list with search, filter and sort"
          width={1898}
          height={842}
          loading="eager"
          className="h-auto w-full"
        />
      </div>
    </section>
  );
}

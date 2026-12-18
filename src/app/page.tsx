import { auth } from "@/auth";
import { SiteHeader } from "@/components/marketing/site-header";
import { Hero } from "@/components/marketing/hero";
import { Features } from "@/components/marketing/features";
import { SiteFooter } from "@/components/marketing/site-footer";
import { Waitlist } from "@/components/marketing/waitlist";

export default async function Home() {
  // Runs on the server. Returns the session, or null if nobody is signed in.
  const session = await auth();

  return (
    <>
      <SiteHeader isSignedIn={!!session?.user} />
      <main className="flex-1">
        <Hero />
        <Features />
        <Waitlist />
      </main>
      <SiteFooter />
    </>
  );
}

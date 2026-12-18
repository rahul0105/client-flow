import { auth } from "@/auth";
import { SiteHeader } from "@/components/marketing/site-header";
import { Hero } from "@/components/marketing/hero";
import { Features } from "@/components/marketing/features";

export default async function Home() {
  // Runs on the server. Returns the session, or null if nobody is signed in.
  const session = await auth();

  return (
    <main className="flex-1">
      <SiteHeader isSignedIn={!!session?.user} />
      <Hero />
      <Features />
    </main>
  );
}

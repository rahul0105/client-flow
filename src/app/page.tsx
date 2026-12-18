import { auth } from "@/auth";
import { SiteHeader } from "@/components/marketing/site-header";

export default async function Home() {
  // Runs on the server. Returns the session, or null if nobody is signed in.
  const session = await auth();

  return (
    <main className="flex-1">
      <SiteHeader isSignedIn={!!session?.user} />
    </main>
  );
}

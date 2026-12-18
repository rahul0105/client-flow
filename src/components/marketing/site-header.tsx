import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

type SiteHeaderProps = {
  isSignedIn: boolean;
};

export function SiteHeader({ isSignedIn }: SiteHeaderProps) {
  return (
    <header className="border-b">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        {/* Left side: logo. Clicking it goes back to the home page. */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">C</span>
          </div>
          <span className="text-base font-semibold tracking-tight">
            ClientFlow
          </span>
        </Link>

        {/* Right side: buttons. Which ones depends on isSignedIn. */}
        <nav className="flex items-center gap-2">
          {isSignedIn ? (
            <Link href="/dashboard" className={buttonVariants()}>
              Go to dashboard
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className={buttonVariants({ variant: "ghost" })}
              >
                Sign in
              </Link>
              <Link href="/register" className={buttonVariants()}>
                Get started
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { loginAsDemo } from "@/lib/actions/auth";

export function DemoLoginButton() {
  const [state, formAction, isPending] = useActionState(loginAsDemo, undefined);

  return (
    <form action={formAction}>
      <Button
        type="submit"
        variant="outline"
        className="w-full"
        disabled={isPending}
      >
        {isPending ? "Opening demo..." : "Try the demo"}
      </Button>
      {state?.error && (
        <p role="alert" className="mt-2 text-sm text-destructive">
          {state.error}
        </p>
      )}
    </form>
  );
}

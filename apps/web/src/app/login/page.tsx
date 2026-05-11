"use client";

import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="w-full max-w-sm space-y-6 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
          Reciplz
        </h1>
        <p className="text-muted-foreground">
          Sign in to manage your kitchen and discover recipes
        </p>
        <div className="space-y-3">
          <Button
            className="w-full"
            onClick={() => signIn("auth0", { callbackUrl: "/dashboard" })}
          >
            Sign in with Email
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={() =>
              signIn("auth0", {
                callbackUrl: "/dashboard",
                connection: "google-oauth2",
              })
            }
          >
            Sign in with Google
          </Button>
        </div>
      </div>
    </main>
  );
}

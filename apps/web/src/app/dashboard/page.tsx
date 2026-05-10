"use client";

import { useSession } from "next-auth/react";
import { Nav } from "@/components/nav";

export default function DashboardPage() {
  const { data: session } = useSession();

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-5xl p-8">
        <h1 className="text-2xl font-bold">
          Welcome back{session?.user?.name ? `, ${session.user.name}` : ""}
        </h1>
        <p className="mt-2 text-muted-foreground">
          Your kitchen and recipe suggestions will appear here.
        </p>
      </main>
    </>
  );
}

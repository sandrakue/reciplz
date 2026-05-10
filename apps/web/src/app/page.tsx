"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

interface HealthStatus {
  status: string;
  database: string;
  redis: string;
  timestamp: string;
}

export default function HomePage() {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api<HealthStatus>("/health")
      .then(setHealth)
      .catch(() => setError("Cannot reach API"));
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-primary">
          Reciplz
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Recipe suggestions based on what you have in your kitchen
        </p>
        <div className="mt-8 rounded-lg border bg-card p-6 shadow-sm">
          {error && (
            <p className="text-sm text-destructive">{error}</p>
          )}
          {!health && !error && (
            <p className="text-sm text-muted-foreground">
              Checking API status...
            </p>
          )}
          {health && (
            <div className="space-y-2 text-sm">
              <p>
                API Status:{" "}
                <span
                  className={
                    health.status === "ok"
                      ? "font-medium text-green-600"
                      : "font-medium text-yellow-600"
                  }
                >
                  {health.status.toUpperCase()}
                </span>
              </p>
              <p>
                Database:{" "}
                <StatusIndicator value={health.database} />
              </p>
              <p>
                Redis:{" "}
                <StatusIndicator value={health.redis} />
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

function StatusIndicator({ value }: { value: string }) {
  const isConnected = value === "connected";
  return (
    <span
      className={
        isConnected ? "font-medium text-green-600" : "font-medium text-red-600"
      }
    >
      {value}
    </span>
  );
}

export default function HomePage() {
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
          <p className="text-sm text-muted-foreground">
            Status:{" "}
            <span className="font-medium text-green-600">Running</span>
          </p>
        </div>
      </div>
    </main>
  );
}

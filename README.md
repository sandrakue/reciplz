# Reciplz

A recipe suggestion app that identifies food from fridge/pantry photos and recommends recipes based on what you have.

## Tech Stack

- **Backend:** TypeScript, NestJS, PostgreSQL
- **Frontend:** Next.js (App Router), Tailwind CSS, shadcn/ui
- **Infrastructure:** AWS (ECS Fargate, RDS, S3)
- **Monorepo:** Turborepo + pnpm workspaces

## Project Structure

```
apps/
  api/          # NestJS backend
  web/          # Next.js frontend
packages/
  shared/       # Shared types and utilities
infrastructure/ # IaC and deployment configs
```

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm 9+

### Setup

```bash
pnpm install
```

### Development

```bash
pnpm dev        # Start all apps
pnpm build      # Build all packages
pnpm lint       # Lint all packages
```

## License

Private

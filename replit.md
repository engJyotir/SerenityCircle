# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### Serenity Circle (`artifacts/serenity-circle`)
- **Type**: react-vite (frontend-only prototype)
- **Preview path**: `/`
- **Description**: Elderly care system web app prototype with role-based dashboards
- **Features**:
  - Login screen with role selection (Elderly, Caregiver, Doctor, Family)
  - Role-specific dashboards with different UIs
  - Navigation sidebar with Dashboard, Alerts, Health Data, Settings sections
  - Card-based layout with soft green/blue color scheme
  - Elder-friendly large buttons on elderly dashboard
  - Mock health data, patient monitoring, alerts system
- **Key files**:
  - `src/App.tsx` — root with login/dashboard state
  - `src/pages/LoginScreen.tsx` — role selection screen
  - `src/pages/Dashboard.tsx` — main layout with sidebar
  - `src/components/Sidebar.tsx` — navigation sidebar
  - `src/components/dashboards/` — role-specific dashboard views
  - `src/components/pages/` — alerts, health data, settings pages
  - `src/components/Card.tsx` — shared card component
  - `src/components/StatusBadge.tsx` — patient status badges

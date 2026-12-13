# Development setup

## Requirements

- Node.js 22
- pnpm 12.29.0

## Install and run

From the repository root:

    pnpm install
    pnpm dev

The web app runs on http://localhost:5173; the API runs on http://localhost:3000.
The API health endpoint is GET /api/health.

Copy apps/api/.env.example to apps/api/.env and apps/web/.env.example to
apps/web/.env when local overrides are needed. Never commit .env files or secrets.

## Quality checks

    pnpm format:check
    pnpm lint
    pnpm typecheck
    pnpm build

## Structure

- apps/web — React, Vite, and TypeScript frontend
- apps/api — Express and TypeScript API
- packages/shared — shared types and utilities
- packages/config — shared TypeScript configuration
- docs — project and engineering documentation

The product is iWorkRemote. Jaye Vinch Consults is the implementation provider.

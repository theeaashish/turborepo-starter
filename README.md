# Turborepo Starter

A Bun workspace with a Next.js app, shared React components, Prisma and PostgreSQL, and reusable ESLint, Prettier, TypeScript, and Vitest configuration.

## Start a project

Install Bun 1.4.5 and the Node.js version in `.node-version`. Next.js and Prisma run on Bun. Tooling that uses Node, including Vitest’s V8 coverage provider, uses the pinned Node version. Install Docker with Compose for the local PostgreSQL service.

From the repository root:

```bash
cp .env.example .env
bun run setup
docker compose up -d --wait postgres
bun run db:migrate
bun run dev
```

Open [localhost:3000](http://localhost:3000). The example database credentials are for the loopback-only Compose service. Set `DATABASE_URL` in the root `.env` for local development, or export it in the deployment environment. If you change `POSTGRES_PORT`, update the port in `DATABASE_URL` too. Redis is available as an optional Compose service.

If your existing database was initialized with `db:push`, follow [Prisma’s baselining procedure](https://www.prisma.io/docs/orm/v7/prisma-migrate/workflows/baselining) before applying the initial migration.

## Commands

| Command                                  | Purpose                                                                   |
| ---------------------------------------- | ------------------------------------------------------------------------- |
| `bun run setup`                          | Install the locked dependencies and generate Prisma Client.               |
| `bun run dev`                            | Start the development server.                                             |
| `bun run build`                          | Build the application for production.                                     |
| `bun run --filter web start`             | Serve the production build.                                               |
| `bun run lint` / `bun run lint:fix`      | Check or fix workspace code with ESLint.                                  |
| `bun run lint:ws`                        | Check workspace manifests with Sherif.                                    |
| `bun run format` / `bun run format:fix`  | Check or format the repository with Prettier.                             |
| `bun run typecheck`                      | Generate Next.js route types and check TypeScript.                        |
| `bun run test` / `bun run test:coverage` | Run Vitest, optionally with coverage.                                     |
| `bun run db:migrate`                     | Apply and create migrations against the local development database.       |
| `bun run db:deploy`                      | Apply checked-in migrations against the configured database.              |
| `bun run db:generate`                    | Regenerate Prisma Client from the schema.                                 |
| `bun run db:push` / `bun run db:studio`  | Prototype schema changes or open Prisma Studio.                           |
| `bun run db:smoke`                       | Verify the configured database has the migrated User table.               |
| `bun run clean`                          | Remove ignored dependency directories and Turbo caches.                   |
| `bun run clean:workspaces`               | Remove ignored dependency directories and Turbo caches inside workspaces. |

## Shared code

- `apps/web` contains the Next.js App Router application.
- `packages/database` contains the Prisma schema, migrations, and PostgreSQL client. Import `prisma` from `@repo/database` in server code.
- `packages/env` holds environment schemas and validators.
- `packages/ui` exports shared components and Tailwind styles. Import `Button` from `@repo/ui/components/ui/button`. To add a shadcn component, run `bun run --filter @repo/ui ui:add <component>`.
- `tooling` contains the shared configuration packages.

## GitHub workflows

CI runs workspace linting, formatting, type checking, Vitest coverage, and a PostgreSQL migration and query check. Run `bun run build` locally or in your deployment pipeline.

The Release workflow runs on demand from the default branch. For version pull requests, allow GitHub Actions to create pull requests in repository settings. Publishing requires a public package, an `NPM_TOKEN` repository secret for npmjs.org, and the **publish** input. Set the Changesets `baseBranch` to match the repository’s default branch if you rename it.

### Dependency updates

[Dependabot](.github/dependabot.yml) checks for Bun dependency and GitHub Actions updates weekly. It groups minor and patch releases by ecosystem and opens separate pull requests for major upgrades. The usual PR checks run on these updates. Review the dependency and `bun.lock` diff before merging, and use `bun audit` to check the Bun lockfile for known advisories.

Dependabot keeps TypeScript on the supported 6.0 line and `@types/node` on the Node 24 line. Update those limits when upgrading the lint tooling or the pinned Node runtime.

# Dashboard Architecture — Modern Admin for Funnels & Checkout


1. Architecture

- Routes & Feature Modules: Use file-based routing or a route manifest where each feature is a self-contained module (feature-folder): `features/funnels`, `features/orders`, `features/customers`, etc. Each module contains pages, components, hooks, and api surface (queries). Routes are thin and delegate to feature modules.
- Shared UI: A `ui/` or `design-system/` package contains primitives (Button, Input, Table, Modal). Feature modules consume primitives; they do not reimplement styles.
- State boundaries: Use server-state libraries (TanStack Query) for remote data and small local UI state with React Context or Zustand for non-remote state that must be shared.
- Avoid spaghetti: Enforce a boundary that all data fetching for a feature belongs in that feature (`features/funnels/api.ts`, `features/funnels/hooks.ts`). Keep components small and purely presentational where possible.

2. Design system

- Build vs Buy: Use a hybrid approach — adopt a lightweight foundation (e.g., Radix UI for accessible primitives) and a tokens-first approach (Tailwind + CSS variables or a token system). Build custom design-system components on top of Radix primitives.
- Enforce consistency: Centralized tokens (colors, spacing, type) exported as a JS/TS module and CSS variables. Storybook for documenting components and visual regression tests (Chromatic) to catch visual drift.
- Accessibility: Use Radix + Headless UI patterns, ensure components expose ARIA props and keyboard interactions. Add accessibility checks in CI (axe-core) and document keyboard patterns in Storybook.

3. Data fetching + state

- Query caching strategy: Use TanStack Query for server state: caching, background refetch, pagination helpers. Each feature registers queries with unique keys, e.g., `['funnels', funnelId]`.
- Client state: Use small scoped stores (Zustand) or React context for UI state that is not persisted (drawer open, local filters). Keep global client state minimal.
- Loading/error/empty states: Component patterns: `Skeleton` components for loading, `ErrorBanner` for retryable errors, and friendly empty-state components with call-to-action (CTA). Standardize these patterns in the design system so features reuse them.
- Filters/sorts/pagination: Encode filter/sort/pagination in the URL (query params) for shareability and back/forward navigation. Use controlled components that update URL state via a router helper; TanStack Query uses those params to fetch pages.

4. Performance

- Bundle splitting: Route-level code splitting and lazy loading for large features. Keep the shell (header, nav) minimal so initial render is fast.
- Virtualization: Use react-virtual or TanStack Table virtualizer for large tables or lists.
- Memoization: Prefer memoization for pure expensive components and use `useMemo`/`React.memo` conservatively.
- Avoid rerenders: Keep provider trees small; avoid passing inline objects as props.
- Instrumentation: Collect RUM metrics (web-vitals, custom traces) and use performance budgets in CI. Monitor Core Web Vitals and introduce alerts when the 75th/95th percentile degrades.

5. Developer Experience & scaling

- Onboarding: A small "engineering playbook" repository with examples and a starter feature template containing: route, page, story, query hook, mock MSW handlers.
- Conventions: Enforce linting (ESLint), formatting (Prettier), commit conventions (Conventional Commits) and PR templates. Provide a minimal checklist in PR template (accessibility, tests, storybook story).
- Prevent one-offs: Component review checklist in PRs, Storybook as canonical source-of-truth, and a review process that focuses on reusability.
- API contracts: Use TypeScript + Zod for runtime validation at the edges. Keep shared types in a `types/` package.

6. Testing strategy

- Unit tests: Pure functions, hooks, and small components with React Testing Library and vitest/jest. Mock network with msw.
- Integration tests: Important flows (creating funnel, editing, saving) tested with React Testing Library + msw to exercise UI + fetching lifecycle.
- E2E: Critical user journeys via Playwright (login, navigate to funnels, create, publish) on a staging environment.
- Minimum before fast shipping: For each feature, require unit tests for business logic and one integration/E2E happy-path smoke test.

7. Release & quality

- Feature flags: Use a feature-flag service (e.g., LaunchDarkly) to gate risky changes and enable staged rollouts.
- Staged rollouts: Canary builds to a subset of users; monitor errors and metrics before wider rollout.
- Error monitoring: Sentry for frontend errors and source maps. Use alerts for error-rate regressions.
- Ship fast but safe: Small PRs, feature flags, CI checks (lint, tests, storybook build), canary rollout, and observability.


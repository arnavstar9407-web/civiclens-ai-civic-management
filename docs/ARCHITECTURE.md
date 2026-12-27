# Architecture

```mermaid
flowchart LR
  U[Browser] --> N[Next.js pages and components]
  N --> D[Demo repository in browser storage]
  N --> A[Analysis route]
  A --> P[Optional configured AI provider]
  A --> F[Deterministic fallback]
  N --> R[Database preview route]
  R --> S[Supabase PostgreSQL]
  M[SQL schema and seed] --> S
```

The UI shares typed domain models and validation. Demo data is persisted in browser storage and seeded on first use. The analysis endpoint returns its method explicitly. SQL migrations describe the production data model. The demo is independent of external credentials.

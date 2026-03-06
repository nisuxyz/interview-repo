# Full-Stack Developer - Live Coding Interview

> **Evaluator guide** -- do NOT share this repo (or the `_solutions/` folder) with candidates.

## Quick Start

```bash
# One-time setup (installs all dependencies):
./setup.sh

# Terminal 1 -- API (NestJS, port 3000):
cd api && npm run start:dev

# Terminal 2 -- Angular (port 4200, proxies /api -> localhost:3000):
cd angular && npm start
```

Open **http://localhost:4200** -- you should see the Project Dashboard with a filter panel and a "No tasks to display" message (tasks won't appear until the candidate completes Exercise 1).

### Useful Commands

| Command                      | What it does                                                                  |
| ---------------------------- | ----------------------------------------------------------------------------- |
| `cd angular && npm test`     | Runs Angular unit tests (Vitest) -- 1 test fails until Exercise 1 is complete |
| `cd api && npm run test:e2e` | Runs API e2e tests (Jest) -- most tests fail until Exercise 2 is complete     |
| `./reset.sh`                 | Resets all exercise files to their state between interviews                   |

---

## Interview Flow (25-35 minutes)

| Phase                                    | Time    | Details                                                   |
| ---------------------------------------- | ------- | --------------------------------------------------------- |
| Setup & orientation                      | 2 min   | Candidate reads repo, starts dev servers                  |
| **Exercise 1** - Angular Dashboard       | ~12 min | Component communication, filtering, unit test             |
| **Exercise 2** - API, Auth & Integration | ~12 min | NestJS endpoint, guard + roles, Angular HTTP service, e2e |
| **Exercise 3** - Helm & Kubernetes       | ~8 min  | Fill in values.yaml + verbal on Helm/kubectl              |

> **Pacing tip:** If the candidate finishes Exercise 1 in under 10 min, they're ahead -- let Exercise 2 breathe. If they're stuck at 15 min, nudge them forward.

---

## Exercise 1: Angular Dashboard (~12 min)

**Files:** `angular/src/app/dashboard/`

The dashboard has three components. The candidate wires them together so filtering works.

| Task   | What                                                                                             | File                        |
| ------ | ------------------------------------------------------------------------------------------------ | --------------------------- |
| **1a** | Add `@Output() filterChange` EventEmitter, implement `onStatusChange` / `onSearchChange`         | `filter-panel.component.ts` |
| **1b** | Add `@Input() tasks`, render with `*ngFor`, fix empty-state condition                            | `task-list.component.ts`    |
| **1c** | Wire parent: `(filterChange)` event binding, `[tasks]` input binding, implement `onFilterChange` | `dashboard.component.ts`    |
| **1d** | **Verbal:** "How would you optimize this for 5,000+ tasks?"                                      | --                          |

**Tests:** `npm test` -- the third test ("should display all tasks by default") will pass once 1a-1c are complete.

**What to watch for:**

- Do they understand `@Input` / `@Output` (or find it quickly in the Angular docs)?
- Clean filter logic: status exact match + case-insensitive search substring
- Bonus: `OnPush` change detection, `trackBy` on `*ngFor`, debouncing, signals

---

## Exercise 2: API, Auth & Integration (~12 min)

**Files:** `api/src/tasks/`, `api/src/auth/`, `angular/src/app/services/`, `angular/src/app/dashboard/`

The API service (`tasks.service.ts`), auth guard (`auth.guard.ts`), and roles decorator (`roles.decorator.ts`) are pre-implemented. The candidate builds the controller, applies the guard and roles, implements the Angular HTTP service, then swaps the dashboard to use live API data.

| Task   | What                                                                                                                     | File                     |
| ------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------ |
| **2a** | Implement `GET /tasks` -- accept `projectId` (required), `status`, `search` query params; validate & delegate to service | `tasks.controller.ts`    |
| **2b** | Apply `@UseGuards(AuthGuard)` + `@Roles('viewer','admin')` to the endpoint                                               | `tasks.controller.ts`    |
| **2c** | Implement `getTasks()` -- build `HttpParams`, `GET` request, error handling with `catchError`                            | `task-api.service.ts`    |
| **2d** | Swap dashboard from hardcoded `allTasks` to `TaskApiService.getTasks()`                                                  | `dashboard.component.ts` |

**Tests:** `npm run test:e2e` -- tests progressively pass as the candidate completes tasks:

- After 2a: health, 400, 200, filter all pass
- After 2b: 403 test passes

**What to watch for:**

- Query param validation and string-to-number coercion for `projectId`
- Correct use of NestJS exceptions (`BadRequestException`, `ForbiddenException`)
- Knowing how to apply `@UseGuards()` and `@Roles()` to a handler
- Proper `HttpParams` construction in Angular
- Error handling that differentiates status codes in `catchError`

---

## Exercise 3: Helm & Kubernetes (~8 min)

**Files:** `k8s/helm/task-api/`

A Helm chart is provided with fully templated `templates/`. The candidate fills in `values.yaml`.

| Task   | What                                                                                 | File          |
| ------ | ------------------------------------------------------------------------------------ | ------------- |
| **3a** | Fill in `values.yaml`: replica count, image, resource requests/limits, probe paths   | `values.yaml` |
| **3b** | **Verbal:** How do you install/upgrade/rollback a Helm release?                      | --            |
| **3c** | **Verbal:** How do you check pod status, view logs, debug a crash (e.g., OOMKilled)? | --            |

**What to watch for:**

- Replicas > 1 for HA (2 minimum, 3 ideal)
- Reasonable Node.js resource values (not 4Gi for an API)
- Readiness probe != liveness probe (most common mistake)
- Knows `helm install/upgrade/rollback`, `helm history`
- Knows `kubectl get pods`, `kubectl describe pod`, `kubectl logs`
- Can explain OOMKilled and how to fix it

---

## Scoring Rubric (100 points)

### Exercise 1 - Angular Dashboard (35 pts)

| Area                                      | Excellent (full)                                                   | Adequate (half)                        | Insufficient (0)         |
| ----------------------------------------- | ------------------------------------------------------------------ | -------------------------------------- | ------------------------ |
| **EventEmitter + Output** (8 pts)         | Correct `@Output`, both handlers emit, type-safe                   | Works but minor issues                 | Missing or broken        |
| **Input + Rendering** (8 pts)             | `@Input`, `*ngFor`/`@for`, trackBy, proper empty state             | Works but no trackBy / wrong condition | Tasks don't render       |
| **Parent Wiring + Filter Logic** (12 pts) | Event binding, input binding, clean filter logic                   | Works but messy or partial             | Components not connected |
| **Verbal: Performance** (7 pts)           | 3+ techniques (OnPush, trackBy, virtual scroll, debounce, signals) | 1-2 techniques                         | Can't discuss            |

### Exercise 2 - API, Auth & Integration (35 pts)

| Area                              | Excellent (full)                                           | Adequate (half)                               | Insufficient (0)        |
| --------------------------------- | ---------------------------------------------------------- | --------------------------------------------- | ----------------------- |
| **Controller Endpoint** (10 pts)  | Validates, coerces types, uses NestJS exceptions           | Works but missing validation                  | Endpoint doesn't work   |
| **Guard + Roles Wiring** (12 pts) | Correct @UseGuards + @Roles, understands guard flow        | Applied but minor issues (wrong key, etc.)    | Guard not applied       |
| **Angular HTTP Service** (7 pts)  | HttpParams, catchError with differentiated handling, retry | Basic GET works                               | Service not implemented |
| **Dashboard API Swap** (6 pts)    | Injects service, subscribes on init, filter still works    | Works but leaks subscription or breaks filter | Not connected           |

### Exercise 3 - Helm & Kubernetes (30 pts)

| Area                                  | Excellent (full)                                         | Adequate (half)                        | Insufficient (0) |
| ------------------------------------- | -------------------------------------------------------- | -------------------------------------- | ---------------- |
| **values.yaml** (12 pts)              | Correct replicas, image, resources, distinct probe paths | Most values correct, minor issues      | Mostly empty     |
| **Verbal: Helm Commands** (9 pts)     | install, upgrade, rollback, history, status              | Knows install/upgrade but not rollback | Can't explain    |
| **Verbal: kubectl Debugging** (9 pts) | get pods, describe, logs, top, exec                      | Knows 2–3 commands                     | Can't debug      |

---

## Repo Structure

```
angular/                    # Angular 21 + Tailwind CSS 4 + Vitest
  src/app/
    app.ts                  # App shell - renders <app-dashboard />
    app.spec.ts             # Unit tests (1 fails until Exercise 1 complete)
    dashboard/
      filter-panel.component.ts   # Exercise 1a - EventEmitter
      task-list.component.ts      # Exercise 1b - @Input + rendering
      dashboard.component.ts      # Exercise 1c + 2d - wiring + API swap
    services/
      task-api.service.ts         # Exercise 2c - HTTP service

api/                        # NestJS 11 + Jest 30
  src/
    tasks/
      tasks.service.ts           # Pre-implemented - findAll() with filtering
      tasks.controller.ts        # Exercise 2a + 2b - endpoint + guard
    auth/
      auth.guard.ts              # Pre-implemented - mock guard with role checking
      roles.decorator.ts         # Pre-implemented - @Roles() decorator
    health/
      health.controller.ts       # GET /health + /health/ready
  test/
    app.e2e-spec.ts              # e2e tests (most fail until Exercise 2)

k8s/helm/task-api/          # Helm chart
  Chart.yaml
  values.yaml               # Exercise 3a - fill in values
  templates/
    deployment.yaml          # Fully templated (references values.yaml)
    service.yaml

_solutions/                 # Evaluator reference - NEVER share with candidates
  exercise-1/dashboard.solution.ts
  exercise-2/api.solution.ts
  exercise-3/values.solution.yaml
```

---

## Before the Interview

1. Run `./setup.sh` (installs all deps)
2. Start both dev servers and verify http://localhost:4200 shows the dashboard
3. Run `./reset.sh` if a previous candidate's work is still present
4. Uncomment `_solutions/` in `.gitignore` before pushing to a candidate-facing branch

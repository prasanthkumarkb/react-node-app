# Architecture Overview

This document describes the intended dependency directions and a concise checklist to align the repo with Clean Architecture principles.

---

## Dependency Diagram (inner → outer)

### Server

- Entities: `server/src/entities/*`
  - Represent core domain objects.
- Use cases / Interactors: `server/src/usecases/*`
  - Implement business rules; depend only on repository _interfaces_.
- Repository interfaces: `server/src/repositories/*`
  - Define methods required by usecases (no DB/code details).
- DAO / Adapters: `server/src/dao/*` and `server/src/config/db.js`
  - Implement repository interfaces, handle persistence.
- Interface Adapters / Controllers: `server/src/interfaces/controllers/*`
  - Map HTTP requests to usecase input and map output to HTTP responses.
- Routes / Delivery: `server/src/interfaces/routes/*`, `server/src/server.js`
  - Wire controllers and DI/composition root.
- External: DB, filesystem, third-party APIs — used only by DAOs/adapters.

Arrow summary (direction of dependency):
Entities <- Usecases <- Repository Interfaces <- DAO/Adapters <- Controllers <- Delivery

### Client

- Domain models / DTOs (optional): `client/src/domain/` (recommended)
- Usecases / Interactors or Redux actions: `client/src/redux/actions/*` or `client/src/usecases/*`
  - Encapsulate business logic and side effects (network, tokens, toasts if appropriate).
- Gateway / API adapter: `client/src/services/api.js`
  - Centralized HTTP client; only this file should perform raw `fetch`/`axios` calls.
- UI (Pages / Components): `client/src/pages/*`, `client/src/components/*`
  - Thin presenters that call actions/usecases and select state.
- External: server API

Arrow summary (recommended):
Domain <- Usecases/Actions <- Gateway/API <- External
UI -> Usecases/Actions -> Gateway

**Current coupling example to fix:**

- `client/src/pages/ProfileEditPage.js` currently calls `api.put(...)` directly from the page. Move that to an action or usecase.

---

## Checklist (actionable items)

### Server

- [ ] Ensure each usecase in `server/src/usecases/*` imports only repository _interfaces_ from `server/src/repositories` (not DAOs).
- [ ] Move persistence logic into `server/src/dao/*` and ensure DAOs implement the repository interfaces.
- [ ] Composition root (e.g., `server/src/server.js`) should instantiate DAOs/adapters and inject them into usecases/controllers.
- [ ] Keep controllers in `server/src/interfaces/controllers/*` thin: transform HTTP → request DTO → call usecase → transform response → HTTP.
- [ ] Verify there are no import cycles and that inner layers (entities/usecases) do not import outer layers (controllers/dao).

### Client

- [ ] Remove direct calls to `client/src/services/api.js` from pages/components. Example: refactor `client/src/pages/ProfileEditPage.js` to dispatch an action or call a usecase instead.
- [ ] Keep a single gateway: `client/src/services/api.js`. All network access must go through it.
- [ ] Put side effects (network calls, token refresh, localStorage, toasts when part of a flow) into `client/src/redux/actions/*` or a `client/src/usecases/*` layer.
- [ ] Ensure components/pages are thin: use `useSelector` to read state and `useDispatch` (or call usecases) to perform actions.
- [ ] Add `client/src/domain/` or `client/src/models/` if you need shared DTOs or domain logic.
- [ ] Configure the store (in `client/src/redux/store.js`) to include thunk/saga middleware for handling async usecases if not present.

### General

- [ ] Add unit tests for at least one server usecase that mocks repository interfaces.
- [ ] Add unit tests or integration tests for at least one client action/usecase that mocks `client/src/services/api.js`.
- [ ] Add `ARCHITECTURE.md` (this file) to the repo root and keep it updated with any structural changes.

---

## Example refactor suggestion (ProfileEditPage)

- Current: Page directly calls `api.put("/api/auth/profile", form)`.
- Recommended:
  1. Add `authActions.updateProfile(form)` in `client/src/redux/actions/authActions.js` which calls `api.put` and dispatches success/failure actions.
  2. In `ProfileEditPage.js`, call `dispatch(updateProfile(form))` and read `loading`/`success` from `state.auth` via `useSelector`.
  3. Keep toast or UI feedback either in the action (side effect) or triggered from a `useEffect` responding to auth state changes.

---

## Where to add new code

- New domain/usecase code: `client/src/usecases/` or `client/src/redux/actions/`.
- New repository interfaces: `server/src/repositories/`.
- New DAOs/adapters: `server/src/dao/`.

---

If you want, I can implement the `ProfileEditPage` refactor now (create `authActions.updateProfile`, update the page) or add example test files.

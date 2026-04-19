# Implementation TODO

Based on `document/prd/backend-event-management-prd.md`

## Phase 0 - Project Initialization And Hello World
- [ ] Create `src/` and move the app entry point into `src/app.js`.
- [ ] Create `src/server.js` with a minimal Express server bootstrap.
- [ ] Add a `GET /health` route that returns a simple success payload.
- [ ] Add a `GET /` route that returns a hello-world JSON response.
- [ ] Update `package.json` scripts so local development runs the new server entry point.
- [ ] Add a basic `.env.example` with placeholder server configuration.
- [ ] Update `.gitignore` if any new generated files or upload folders need to be ignored.
- [ ] Add a short README section for local startup and hello-world verification.
- [ ] Add a deployment note for the hello-world version so the app can be deployed immediately after this step.
- [ ] Verify the hello-world server runs locally.

## Phase 1 - Deployable Starter And CI/CD
- [ ] Choose a first deployment target suitable for a simple Express app.
- [ ] Add the minimum deployment configuration needed for the chosen platform.
- [ ] Add a production start script if the deployment target needs one.
- [ ] Add a basic CI workflow that installs dependencies on every push.
- [ ] Extend the CI workflow to run a placeholder quality check or startup verification.
- [ ] Add a lightweight health-check step in CI so deployment failures are caught early.
- [ ] Document the deployment flow and required environment variables in README.
- [ ] Document how CI/CD is expected to behave for future contributors.
- [ ] Confirm the hello-world app can be deployed before deeper feature work begins.

## Phase 2 - Basic API Output With Mock Data
- [ ] Create a temporary mock events data file with 2-3 sample events.
- [ ] Add `GET /events` that returns the mock event list.
- [ ] Add `GET /events/:eventId` that returns one mock event by ID.
- [ ] Add a simple not-found response for unknown mock event IDs.
- [ ] Create a small response helper so mock endpoints return a consistent shape.
- [ ] Add a simple API overview section to README with example mock routes.
- [ ] Document the mock-data phase in `document/TODO.md` or README notes if needed.
- [ ] Review mock responses for sensitive-data safety and consistent field naming.
- [ ] Verify the mock event routes manually.

## Phase 3 - Scalable Project Structure
- [ ] Create `src/config/`, `src/modules/`, `src/middleware/`, `src/utils/`, and `src/constants/`.
- [ ] Create the `auth`, `users`, `events`, and `registrations` module folders.
- [ ] Move route registration into a central app setup flow.
- [ ] Create placeholder route files for each planned module.
- [ ] Create placeholder controller and service files for each planned module.
- [ ] Add a shared `ApiError` utility.
- [ ] Add a shared response utility for consistent success payloads.
- [ ] Add a global error middleware placeholder and wire it into the app.
- [ ] Add a short architecture section to README that explains the module layout.
- [ ] Review file and folder naming for consistency with the project rules.

## Phase 4 - Config And Environment Handling
- [ ] Create `src/config/env.js` for environment variable access.
- [ ] Move all environment reads behind a single config layer.
- [ ] Define required variables such as `PORT`, `MONGODB_URI`, and `JWT_SECRET`.
- [ ] Add clear startup errors when required variables are missing.
- [ ] Expand `.env.example` with the full set of required config variables.
- [ ] Document each environment variable in README.
- [ ] Confirm no secrets are hardcoded in source files.
- [ ] Add a checklist item in docs for secure secret handling in local and deployed environments.

## Phase 5 - Database Connection
- [ ] Install and configure the database library for MongoDB and Mongoose.
- [ ] Create `src/config/db.js` for database connection logic.
- [ ] Connect the app to the database during startup.
- [ ] Add clean startup logging for database connection success/failure.
- [ ] Fail fast if the database connection cannot be established in required environments.
- [ ] Document database setup and local connection steps in README.
- [ ] Verify the app still starts cleanly with the database connected.

## Phase 6 - Core Middleware And Shared Infrastructure
- [ ] Add JSON body parsing and any basic request middleware needed globally.
- [ ] Create `src/middleware/error.middleware.js`.
- [ ] Create `src/middleware/validate.middleware.js`.
- [ ] Create `src/middleware/auth.middleware.js` placeholder behavior.
- [ ] Add a base logger utility in `src/utils/logger.js`.
- [ ] Add shared constants for messages and roles.
- [ ] Standardize error response shape across the app.
- [ ] Document shared middleware responsibilities in README or a docs note.
- [ ] Review error messages so they do not leak sensitive details.

## Phase 7 - User Model
- [ ] Create `src/modules/users/user.model.js`.
- [ ] Add required user fields: name, email, passwordHash, timestamps.
- [ ] Add a unique constraint or index for email.
- [ ] Add any needed schema normalization for email casing.
- [ ] Create `src/modules/users/user.service.js` placeholder methods for lookup and profile access.
- [ ] Document the user model fields in code comments or README architecture notes.
- [ ] Verify the user model can be loaded without runtime errors.

## Phase 8 - Authentication Signup
- [ ] Install dependencies for password hashing and JWT support.
- [ ] Create `src/modules/auth/auth.validation.js` for signup validation rules.
- [ ] Create `src/modules/auth/auth.service.js` signup logic.
- [ ] Create `src/modules/auth/auth.controller.js` signup handler.
- [ ] Create `src/modules/auth/auth.routes.js` and register `POST /auth/signup`.
- [ ] Validate signup input for name, email, and password.
- [ ] Hash the password before saving the user.
- [ ] Reject duplicate email registration attempts.
- [ ] Return a safe user payload without `passwordHash`.
- [ ] Add clear error handling for invalid signup requests.
- [ ] Document the signup endpoint in README with example request/response.
- [ ] Review signup flow for secret handling and password safety.
- [ ] Manually test successful and failed signup flows.

## Phase 9 - Authentication Login
- [ ] Add login validation rules in `auth.validation.js`.
- [ ] Implement login logic in `auth.service.js`.
- [ ] Add `POST /auth/login` to `auth.routes.js`.
- [ ] Look up the user by email during login.
- [ ] Compare the supplied password against the stored hash.
- [ ] Issue a JWT with a minimal payload.
- [ ] Return a generic `Invalid credentials` error for failed login attempts.
- [ ] Add config support for JWT secret and expiry values.
- [ ] Document the login flow and bearer token usage in README.
- [ ] Review JWT payload contents for least-privilege data exposure.
- [ ] Manually test successful and failed login flows.

## Phase 10 - Current User Endpoint
- [ ] Implement token verification in `auth.middleware.js`.
- [ ] Attach authenticated user context to the request object.
- [ ] Add `GET /auth/me`.
- [ ] Return the current authenticated user profile without sensitive fields.
- [ ] Handle missing, malformed, and invalid tokens cleanly.
- [ ] Document protected-route usage in README.
- [ ] Verify token-protected profile access manually.

## Phase 11 - Event Model
- [ ] Create `src/modules/events/event.model.js`.
- [ ] Add required event fields from the PRD.
- [ ] Add optional event image and metadata fields from the PRD as nullable or optional.
- [ ] Add `createdBy` as a reference to the user model.
- [ ] Ensure timestamps are enabled and dates are stored in UTC-friendly form.
- [ ] Document event model fields and assumptions.
- [ ] Verify the event model loads cleanly.

## Phase 12 - Create Event
- [ ] Create event validation rules for required fields.
- [ ] Create `event.service.js` logic for event creation.
- [ ] Create `event.controller.js` handler for create event.
- [ ] Create `event.routes.js` and register `POST /events`.
- [ ] Require authentication for event creation.
- [ ] Set `createdBy` from the authenticated user context.
- [ ] Reject invalid event dates and missing required fields.
- [ ] Return the created event in the standard response shape.
- [ ] Document the create-event endpoint in README.
- [ ] Review create-event input validation and authorization behavior.
- [ ] Manually test successful and failed event creation.

## Phase 13 - View Events
- [ ] Implement service logic for listing all events.
- [ ] Add `GET /events`.
- [ ] Implement service logic for fetching an event by ID.
- [ ] Add `GET /events/:eventId`.
- [ ] Return a clean not-found response for unknown event IDs.
- [ ] Keep response fields consistent between list and detail routes.
- [ ] Document event list/detail endpoints and sample responses.
- [ ] Manually test event list and detail behavior.

## Phase 14 - Update And Delete Own Event
- [ ] Add event update validation rules.
- [ ] Implement event update service logic.
- [ ] Add `PATCH /events/:eventId`.
- [ ] Enforce event ownership before updates are allowed.
- [ ] Implement event delete service logic.
- [ ] Add `DELETE /events/:eventId`.
- [ ] Enforce event ownership before deletion is allowed.
- [ ] Decide and document MVP delete behavior as hard delete unless changed.
- [ ] Return clear forbidden and not-found responses where appropriate.
- [ ] Document ownership rules in README.
- [ ] Manually test update/delete success and failure scenarios.

## Phase 15 - Registration Model
- [ ] Create `src/modules/registrations/registration.model.js`.
- [ ] Add `userId`, `eventId`, and `registeredAt` fields.
- [ ] Add the unique `(userId, eventId)` constraint/index.
- [ ] Document the many-to-many relationship through registrations.
- [ ] Verify the registration model loads cleanly.

## Phase 16 - Register For Event
- [ ] Create registration service logic for `POST /events/:eventId/register`.
- [ ] Create registration controller logic for register requests.
- [ ] Create registration route wiring for nested event registration.
- [ ] Require authentication for registration.
- [ ] Verify the target event exists before creating a registration.
- [ ] Prevent duplicate registrations in service logic.
- [ ] Return a clean conflict-style error for duplicate registration attempts.
- [ ] Document the register endpoint and rules in README.
- [ ] Review registration flow for authorization and input safety.
- [ ] Manually test successful and duplicate registration behavior.

## Phase 17 - Unregister And Registration Views
- [ ] Implement unregister service logic.
- [ ] Add `DELETE /events/:eventId/register`.
- [ ] Remove only the current user's registration for that event.
- [ ] Add `GET /events/:eventId/registrations`.
- [ ] Add `GET /registrations/me`.
- [ ] Decide and document the MVP visibility rule for event registration lists.
- [ ] Return clear not-found responses when unregister targets do not exist.
- [ ] Document the registration read routes in README.
- [ ] Manually test unregister and registration-list routes.

## Phase 18 - Upload/Image Support
- [ ] Choose the upload middleware library and install it.
- [ ] Create `src/middleware/upload.middleware.js`.
- [ ] Add local upload destination handling.
- [ ] Restrict allowed file types to images only.
- [ ] Add file size limits.
- [ ] Rename files safely instead of trusting original names.
- [ ] Add image field handling to event create or update flow.
- [ ] Save the image path on the event record.
- [ ] Ignore upload directories in `.gitignore` if needed.
- [ ] Document upload behavior, limits, and local storage assumptions.
- [ ] Review upload flow for path safety and invalid file rejection.
- [ ] Manually test valid and invalid image uploads.

## Phase 19 - Testing Setup
- [ ] Choose the project test framework and assertion approach.
- [ ] Install test dependencies.
- [ ] Add a `test` script to `package.json`.
- [ ] Add basic test environment setup.
- [ ] Add one smoke test that verifies the app boots or the health route responds.
- [ ] Update CI to run the test suite.
- [ ] Document how to run tests locally.

## Phase 20 - Service-Level Unit Tests
- [ ] Add at least one unit test for the user service.
- [ ] Add at least one unit test for the auth service signup logic.
- [ ] Add at least one unit test for the auth service login logic.
- [ ] Add at least one unit test for the event service create logic.
- [ ] Add at least one unit test for the event service update logic.
- [ ] Add at least one unit test for the registration service register logic.
- [ ] Add at least one unit test for the registration service unregister logic.
- [ ] Use descriptive test names that clearly state expected behavior.
- [ ] Review test coverage to ensure each service method has at least one unit test where required.

## Phase 21 - Integration Tests For Core Flows
- [ ] Add an integration test for signup.
- [ ] Add an integration test for login.
- [ ] Add an integration test for `GET /auth/me`.
- [ ] Add an integration test for create event.
- [ ] Add an integration test for list events.
- [ ] Add an integration test for update own event.
- [ ] Add an integration test for delete own event.
- [ ] Add an integration test for register for event.
- [ ] Add an integration test for unregister from event.
- [ ] Add an integration test for duplicate registration rejection.
- [ ] Document the expected test data setup strategy.

## Phase 22 - Validation And Error Handling Hardening
- [ ] Centralize validation error formatting.
- [ ] Review all endpoints for consistent success and error response shapes.
- [ ] Add missing not-found, unauthorized, forbidden, and conflict responses.
- [ ] Ensure invalid IDs are rejected cleanly.
- [ ] Ensure internal errors are handled by the global error middleware.
- [ ] Review logs so they are useful without leaking secrets or tokens.
- [ ] Document common API error responses in README.

## Phase 23 - Security Pass
- [ ] Review all environment-variable usage and remove any hardcoded secrets.
- [ ] Confirm password hashes are never returned in any endpoint.
- [ ] Confirm JWT secrets and config only come from environment variables.
- [ ] Add auth-route rate limiting if included in the chosen MVP slice.
- [ ] Review input validation coverage across auth, events, registrations, and uploads.
- [ ] Review upload restrictions again for file type and size safety.
- [ ] Review authorization checks for event ownership and protected routes.
- [ ] Add or update security notes in README.

## Phase 24 - Documentation Pass
- [ ] Update README with final project purpose and architecture summary.
- [ ] Add setup instructions for local development.
- [ ] Add environment variable documentation.
- [ ] Add API endpoint documentation with sample request/response shapes.
- [ ] Add authentication usage notes for bearer tokens.
- [ ] Add database setup notes.
- [ ] Add testing instructions.
- [ ] Add deployment instructions.
- [ ] Add known limitations and future enhancements from the PRD.
- [ ] Review function comments and inline documentation where logic is not self-evident.

## Phase 25 - MVP Release Readiness
- [ ] Run the full test suite.
- [ ] Run the app locally and smoke-test all core routes.
- [ ] Confirm CI passes on the latest branch.
- [ ] Confirm deployment configuration still works after feature growth.
- [ ] Review the TODO list and mark completed items.
- [ ] Review the PRD acceptance criteria one by one.
- [ ] Prepare a short release note or milestone summary for MVP completion.

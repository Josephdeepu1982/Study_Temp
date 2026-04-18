# Backend Event Management API PRD

## Document Overview
- Product: Event Management Backend API
- Status: Draft
- Scope: Backend-only MVP
- Primary audience: Solo developer / learner building a scalable Express API

## 1. Product Summary
This project will provide a backend API for an event management application where users can sign up, authenticate, create events, upload event images, and register for events. The MVP is designed to be clean, modular, and easy to extend as the codebase grows.

The backend should prioritize clarity, predictable API behavior, and a scalable structure over premature complexity. The project should be implementation-ready for a beginner-friendly stack while leaving room for production-grade improvements later.

## 2. Problem Statement
The current repository is an early Express starter with minimal dependencies and placeholder folders. It needs a clear product definition and a scalable backend design so future implementation work can be organized around stable modules, consistent patterns, and well-defined business rules.

## 3. Goals
The MVP should:
- Provide secure user authentication with JWT.
- Allow authenticated users to create, update, and delete their own events.
- Allow users to browse events and view event details.
- Allow users to register and unregister for events.
- Prevent duplicate registrations.
- Support optional event image uploads.
- Establish a clean modular backend structure that is easy to test and grow.

## 4. Non-Goals
The MVP will not include:
- Frontend or client application requirements
- Payment processing
- Waitlists
- Notifications or email reminders
- Social features such as comments, ratings, or favorites
- Full admin dashboard
- Cloud storage for uploads in the first version

## 5. Recommended Technical Direction
These defaults are recommended for this project because they are beginner-friendly and align well with the desired modular architecture:
- Runtime/framework: `Node.js` + `Express`
- Module format: ES modules
- Database: `MongoDB` with `Mongoose`
- Authentication: JWT bearer tokens
- Password hashing: `bcrypt`
- Upload strategy: local file uploads for MVP
- Date storage: UTC timestamps
- API style: REST with nested registration routes under events

The PRD stays focused on product and backend behavior, but these assumptions should guide implementation unless requirements change.

## 6. Current Starting Point
The repository currently includes:
- `package.json` with `express` and `nodemon`
- A root-level `app.js`
- Empty placeholder folders: `controllers/`, `models/`, `routes/`, and `public/`

Implementation should evolve this starter into a feature-based `src/` architecture without requiring a rewrite of product expectations later.

## 7. Target Project Structure
The backend should move toward the following structure:

```text
src/
  app.js
  server.js

  config/
    db.js
    env.js

  modules/
    auth/
      auth.routes.js
      auth.controller.js
      auth.service.js
      auth.validation.js

    users/
      user.model.js
      user.service.js

    events/
      event.routes.js
      event.controller.js
      event.service.js
      event.model.js
      event.validation.js

    registrations/
      registration.routes.js
      registration.controller.js
      registration.service.js
      registration.model.js

  middleware/
    auth.middleware.js
    error.middleware.js
    upload.middleware.js
    validate.middleware.js

  utils/
    ApiError.js
    response.js
    logger.js

  constants/
    roles.js
    messages.js
```

### Layer Responsibilities
`routes`
- Define endpoint paths
- Attach middleware
- Delegate to controllers

`controller`
- Read request input
- Call service methods
- Format API responses

`service`
- Hold business rules and core module logic
- Coordinate model access and validation-related decisions

`model`
- Define database schema and persistence rules

`middleware`
- Reusable request lifecycle behavior such as auth, validation, uploads, and error handling

`config`
- Centralize environment and database setup

## 8. Users and Roles
### Primary User Types
`guest`
- Can browse public event data
- Can sign up and log in

`authenticated user`
- Can manage their own profile data
- Can create, update, and delete their own events
- Can register and unregister for events

`admin` (optional future role)
- Not required for MVP behavior
- May later gain permission to manage all events and users

## 9. Functional Requirements
### 9.1 Authentication Module
The authentication module must:
- Allow user sign up with name, email, and password
- Allow user login with email and password
- Hash passwords before storage
- Return JWTs after successful authentication
- Protect private routes using bearer token authentication
- Allow retrieval of the current authenticated user via `GET /auth/me`

### 9.2 User Module
The user module must:
- Store basic user profile data
- Support retrieval of the authenticated user's current profile

The user module may later support:
- Profile updates
- Role assignment
- Account status management

### 9.3 Event Module
The event module must:
- Allow authenticated users to create events
- Allow viewing all events
- Allow viewing a single event by ID
- Allow event creators to update their own events
- Allow event creators to delete their own events
- Associate each event with the user who created it

### 9.4 Registration Module
The registration module must:
- Allow an authenticated user to register for an event
- Allow an authenticated user to unregister from an event
- Prevent duplicate registrations for the same user and event
- Allow viewing registrations for a given event
- Allow viewing the events the current user has registered for

### 9.5 Upload/Image Module
The upload module must:
- Accept image uploads for events
- Save a file path or image URL reference with the event
- Restrict uploads to supported image file types
- Enforce file size limits
- Safely rename uploaded files instead of trusting original filenames

For the MVP, event images should be optional unless future product direction changes.

## 10. Data Model Requirements
### 10.1 User
Required fields:
- `id`
- `name`
- `email`
- `passwordHash`
- `createdAt`
- `updatedAt`

Optional fields:
- `role`

Rules:
- `email` must be unique
- Passwords must never be stored in plain text

### 10.2 Event
Required fields:
- `id`
- `title`
- `description`
- `date`
- `location`
- `createdBy`
- `createdAt`
- `updatedAt`

Optional fields:
- `imageUrl` or `imagePath`
- `maxAttendees`
- `status`
- `registrationDeadline`
- `tags` or `category`

Rules:
- `createdBy` must reference the user who created the event
- Event date must be valid
- Ownership rules must apply for update and delete operations

### 10.3 Registration
Required fields:
- `id`
- `userId`
- `eventId`
- `registeredAt`

Rules:
- The `(userId, eventId)` pair must be unique
- Registration records represent the many-to-many relationship between users and events

## 11. Entity Relationships

```mermaid
flowchart LR
    User[User]
    Event[Event]
    Registration[Registration]

    User -->|"creates many"| Event
    User -->|"has many"| Registration
    Event -->|"has many"| Registration
    Registration -->|"belongs to one"| User
    Registration -->|"belongs to one"| Event
```

## 12. API Requirements
### 12.1 Auth Endpoints
- `POST /auth/signup`
  - Create a new user account
- `POST /auth/login`
  - Authenticate user and return a JWT
- `GET /auth/me`
  - Return the current authenticated user's profile

### 12.2 Event Endpoints
- `GET /events`
  - Return all events
- `GET /events/:eventId`
  - Return details for one event
- `POST /events`
  - Create an event
  - Requires authentication
- `PATCH /events/:eventId`
  - Update an event
  - Requires authentication and ownership check
- `DELETE /events/:eventId`
  - Delete an event
  - Requires authentication and ownership check

### 12.3 Registration Endpoints
Nested routes are the preferred MVP design:
- `POST /events/:eventId/register`
  - Register the current user for an event
- `DELETE /events/:eventId/register`
  - Unregister the current user from an event
- `GET /events/:eventId/registrations`
  - Return registrations for a specific event
- `GET /registrations/me`
  - Return registrations or registered events for the current user

### 12.4 Future Query Support
The event listing endpoint should be designed so it can later support:
- pagination
- search
- date filtering
- location filtering
- sorting

## 13. Authorization Rules
The API must distinguish authentication from authorization:
- Authentication verifies who the user is.
- Authorization verifies whether the user is allowed to perform the action.

MVP authorization rules:
- Only authenticated users can create events.
- Only the event creator can update or delete that event.
- Only authenticated users can register or unregister for events.
- Registration visibility should default to authenticated access and may later be narrowed further based on privacy needs.

## 14. Validation Requirements
The API must validate all incoming request data before business logic executes.

Minimum validation requirements:
- Valid email format
- Minimum password length
- Non-empty event title
- Valid event date
- Optional rule preventing events from being created in the past
- Valid event ID and registration ID formats
- Valid upload file type and file size

Validation should be centralized and reusable to keep controllers thin and consistent.

## 15. Error Handling Requirements
The backend should provide consistent error responses using a global error handler.

Common error cases include:
- invalid credentials
- unauthorized or missing token
- forbidden ownership action
- event not found
- user not found
- duplicate registration
- invalid input
- upload validation failure

Recommended response shape:
- success flag
- message
- optional data payload
- optional error details for validation failures

## 16. Security and Reliability Requirements
The MVP must follow these baseline practices:
- Hash passwords with a strong algorithm such as `bcrypt`
- Never expose password hashes in API responses
- Keep JWT payloads minimal
- Use `Authorization: Bearer <token>` for protected routes
- Return generic login failure messages such as `Invalid credentials`
- Do not trust user-provided upload filenames
- Restrict upload type and size

Near-term security enhancements:
- rate limiting on auth routes
- refresh token strategy
- stricter role-based permissions

## 17. Data and Lifecycle Rules
- Store timestamps in UTC
- Decide early whether deleted events are hard-deleted or soft-deleted
- For MVP simplicity, hard delete is acceptable, but soft delete is safer for real event systems
- If event capacity is introduced later, registration behavior for full events must be clearly defined
- If registration deadlines are introduced, the registration service must enforce them consistently

## 18. Non-Functional Requirements
The backend should be:
- Easy to understand for a learner or new contributor
- Organized for modular growth
- Ready for basic unit and integration testing later
- Consistent in response formatting and error handling
- Structured so major features can be expanded without large rewrites

## 19. Phased Scope
### Phase 1: MVP
- User signup
- User login
- JWT-protected routes
- Get current user profile
- Create event
- Update own event
- Delete own event
- View all events
- View single event
- Register for event
- Unregister from event
- Prevent duplicate registrations
- Upload event image
- Basic validation and centralized error handling

### Phase 2: Near-Term Enhancements
- Pagination and filtering for events
- Profile update support
- Event categories or tags
- Event status such as draft/published/cancelled
- Capacity limits
- Registration deadline logic

### Phase 3: Future Improvements
- Admin role and role-based access control
- Waitlists
- Notifications and reminders
- Cloud image storage
- Analytics for creators
- Attendance tracking

## 20. Acceptance Criteria
The MVP will be considered complete when:
- A new user can sign up and log in successfully
- Protected routes reject unauthenticated requests
- An authenticated user can create an event
- Only the event creator can update or delete that event
- Public users can view event listings and event details
- An authenticated user can register for an event once
- Duplicate registration attempts are rejected
- A user can unregister from an event
- Event image uploads accept only valid image files within configured limits
- Validation errors and business errors return consistent API responses
- The codebase structure supports modular growth under `src/`

## 21. Open Decisions To Revisit During Implementation
These items do not block the PRD, but should be confirmed when implementation begins:
- Whether event images should remain optional or become required
- Whether registration lists are visible to all authenticated users or only creators
- Whether delete behavior should be hard delete or soft delete
- Whether admin behavior should be included in the first implementation milestone
- Whether pagination should be included in MVP or deferred to the next phase

## 22. Implementation Readiness Summary
This PRD defines a backend-first MVP that is appropriately scoped for a strong portfolio or learning project. It gives the project a clean modular direction, a clear domain model, and enough product clarity to begin turning requirements into implementation tasks, API contracts, and development milestones.

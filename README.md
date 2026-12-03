# WorkSphere

## Multi-Tenant Project Management & Workflow Automation Platform

WorkSphere is a SaaS platform designed to help organizations manage projects, assign tasks, monitor progress and collaborate within isolated organizational workspaces.

## Assessment 01

Role-Based Frontend Architecture and Dashboard Implementation.

## Key Features

- Five role-specific dashboards
- Responsive desktop and mobile interface
- JWT-based authentication
- Role-based access control
- Organization-level data isolation
- Project and task monitoring
- Read-only auditor dashboard
- Reusable UI and form components
- Accessible login form
- Centralized API configuration
- Automated frontend and backend tests

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL 17 |
| Authentication | JWT, bcryptjs |
| Frontend Testing | Vitest, React Testing Library |
| Backend Testing | Node.js Test Runner |
| Version Control | Git |

## User Roles

| Role | Responsibility |
|---|---|
| Platform Administrator | Platform-level monitoring |
| Organization Owner | Organization projects and tasks |
| Project Manager | Project and task monitoring |
| Team Member | Assigned task monitoring |
| Auditor | Read-only organizational reporting |

## Project Structure

- app/ - Next.js pages and dashboards
- components/ - Reusable UI components
- lib/ - Centralized API configuration
- backend/ - Express API and authentication
- backend/database/ - Database schema and demo seed script
- backend/tests/ - Backend automated tests
- tests/ - Frontend automated tests
- docs/ - Assessment documentation and test reports

## Local Installation

Prerequisites:

- Node.js (tested with version 26.13.1)
- npm
- PostgreSQL 17
- Git

Install frontend dependencies from the project root:

```bash
npm ci
```

Install backend dependencies:

```bash
cd backend
npm ci
cd ..
```

## Environment Configuration

Copy .env.example to .env.local in the project root.

Copy backend/.env.example to backend/.env.

Configure the backend environment variables:

- DB_HOST
- DB_PORT
- DB_USER
- DB_PASSWORD
- DB_NAME
- PORT
- JWT_SECRET

Use a strong, randomly generated JWT secret.

Never commit actual environment files or credentials.

## Database Setup

Create a new empty PostgreSQL database named worksphere.

Restore the database schema from the project root:

```bash
psql -h localhost -U postgres -d worksphere -v ON_ERROR_STOP=1 -f backend/database/schema.sql
```

Configure backend/.env to connect to the new database.

For local demo testing, set DEMO_PASSWORD to a private password containing at least 12 characters.

Run the seed script from the backend directory:

```bash
node database/seed.js
```

The seed script requires an empty database.

Demo records include:

- 2 organizations
- 5 users
- 5 organization memberships
- 2 projects
- 3 tasks

## Demo Accounts

| Email | Role |
|---|---|
| admin@example.com | Platform Administrator |
| owner@example.com | Organization Owner |
| manager@example.com | Project Manager |
| member@example.com | Team Member |
| auditor@example.com | Auditor |

For a freshly seeded local database, use the password configured through DEMO_PASSWORD.

Shared demo passwords are for isolated local testing only.

## Running the Application

Terminal 1 - Backend:

```bash
cd backend
node server.js
```

Terminal 2 - Frontend, from the project root:

```bash
npm run dev
```

Application: http://localhost:3000

Backend API: http://localhost:5000

Health endpoint: http://localhost:5000/api/health

## Automated Testing

Frontend tests:

```bash
npx vitest run
```

TypeScript verification:

```bash
npx tsc --noEmit
```

Production build:

```bash
npm run build
```

Backend tests require the running backend and the appropriate test account environment variables:

- TEST_OWNER_PASSWORD
- TEST_MANAGER_PASSWORD
- TEST_MEMBER_PASSWORD
- TEST_AUDITOR_PASSWORD
- TEST_ADMIN_EMAIL
- TEST_ADMIN_PASSWORD

Run backend tests from the project root:

```bash
node --test backend/tests/*.test.*
```

## Recorded Verification Results

| Verification | Result |
|---|---|
| Frontend automated tests | 11 passed |
| Backend automated tests | 12 passed |
| Total automated tests | 23 passed |
| Fresh database login checks | 5/5 passed |
| Fresh database security checks | 3/3 passed |
| Total verification checks | 31/31 passed |
| TypeScript verification | Passed |
| Production build | Passed |
| Database schema restoration | Passed |
| Demo seed execution | Passed |
| Demo record verification | Passed |

## Security

- Password hashing with bcryptjs
- JWT authentication
- Backend role and organization checks
- Protected dashboard routes
- Environment-based configuration
- Parameterized database queries
- Git exclusion rules for private credentials

## Assessment Evidence

- docs/Assessment-01.md
- docs/API-Test-Results.txt
- docs/Consolidated-Test-Report.txt
- docs/Frontend-Test-Report.txt

## Current Scope and Limitations

Assessment 01 focuses on frontend architecture, role-based dashboards,
authentication integration and initial project and task monitoring.

Advanced workflow automation, real-time collaboration, analytics,
additional CRUD APIs and production infrastructure are planned for
subsequent assessments.

Fresh database login and security verification completed successfully. Public deployment remains pending.

## Project Status

Assessment 01 implementation and local verification are in progress
toward final submission.

Project uploaded to a private GitHub repository. Public release, live deployment and demonstration evidence remain pending.


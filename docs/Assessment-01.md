
# WorkSphere – Assessment 01

## 1. Project Overview

WorkSphere is a multi-tenant SaaS platform for project
management, team collaboration, workflow automation,
and performance analytics.

## 2. Assessment Objective

Implement a secure authentication and authorization
system with role-based access control and organization-level
data isolation.

## 3. Technology Stack

- Frontend: Next.js, React, TypeScript, Tailwind CSS
- Backend: Node.js, Express.js
- Database: PostgreSQL
- Authentication: JSON Web Token (JWT)
- Password Security: Bcrypt
- Development Environment: Visual Studio Code
- API Testing: PowerShell

## 4. User Roles

1. Platform Administrator
2. Organization Owner
3. Project Manager
4. Team Member
5. Auditor

## 5. Implemented Features

- User authentication and login
- Role-based dashboard navigation
- PostgreSQL database integration
- JWT authentication with one-hour expiration
- Bcrypt password hashing
- Protected frontend routes
- Protected backend API endpoints
- Organization-level project and task isolation
- Platform administrator dashboard
- Database-driven dashboard statistics
- Logout functionality
- Administrator password rotation
- Token version-based session invalidation

## 6. Database Tables

- users
- organizations
- organization_members
- projects
- tasks

The users table includes a token_version column
for session invalidation.

## 7. API Endpoints

| Method | Endpoint |
|--------|----------|
| GET | /api/health |
| POST | /api/login |
| GET | /api/projects |
| GET | /api/tasks |
| GET | /api/my-tasks |
| GET | /api/auditor/dashboard |
| GET | /api/platform-admin/dashboard |

## 8. Security Implementation

- Passwords are stored as bcrypt hashes.
- JWT tokens use the HS256 algorithm.
- JWT tokens expire after one hour.
- Protected APIs require valid authentication.
- Organization membership is checked before data access.
- Unauthorized cross-organization requests are rejected.
- Password rotation increments the token version.
- Tokens with outdated versions are rejected.

## 9. Manual Testing Results

| Test Case | Result |
|-----------|--------|
| Backend health check | PASS |
| Database connectivity | PASS |
| Admin login | PASS |
| Owner login | PASS |
| Own organization project access | PASS |
| Cross-organization project access | PASS - 403 |
| Cross-organization task access | PASS - 403 |
| Unauthorized admin access | PASS - 403 |
| Missing JWT token | PASS - 401 |
| Invalid JWT token | PASS - 401 |
| Password rotation | PASS |
| Token version increment | PASS |
| Old session rejection | PASS - 401 |
| Latest password login | PASS |
| Previous password rejection | Confirmation pending |

## 10. Local Development URLs

Frontend: http://localhost:3000

Backend: http://localhost:5000

Health Check: http://localhost:5000/api/health

## 11. Key Implementation Files

- backend/server.js
- backend/auth.js
- backend/db.js
- backend/projects.js
- backend/tasks.js
- backend/rotateAdminPassword.js
- app/login/page.tsx
- app/platform-admin/page.tsx

## 12. Security Guidelines

- Never commit environment secrets to GitHub.
- Never expose passwords or JWT tokens.
- Use unique and strong passwords.
- Validate organization membership on protected APIs.
- Invalidate existing sessions after password changes.

## 13. Conclusion

The authentication, authorization, tenant isolation,
password rotation, and session invalidation features
have been implemented and manually tested.

## 14. Assessment Status

Implementation and manual security testing completed
for the features listed above.

Pending:
- Final verification against the assessment handbook
- Confirmation of previous password rejection
- Automated test coverage
- Submission evidence collection

## 15. Additional Testing Results

- Production build: PASSED
- TypeScript compilation: PASSED
- Backend syntax checks: PASSED
- Backend server: RUNNING
- PostgreSQL database: CONNECTED
- Five role-based dashboards: WORKING
- Mobile viewport testing (320px): TESTED
- Horizontal table scrolling: VERIFIED

Final assessment verification and automated
test coverage remain pending.


## 16. Automated API Testing
- Total automated tests: 6
- Passed: 6
- Failed: 0
- Skipped: 0
- Backend health check: PASSED
- Database connectivity: PASSED
- Unauthenticated access rejection: PASSED
- Test evidence: docs/API-Test-Results.txt
- Test script: backend/tests/api.test.js

Automated role-based authorization and tenant
isolation testing remain pending.

## 17. Owner Authorization and Tenant Isolation
- Owner authentication: PASSED
- Own organization access: HTTP 200 - PASSED
- Cross-organization access: HTTP 403 - PASSED
- Platform Admin access rejection: HTTP 403 - PASSED
- Owner automated test: 1/1 PASSED
- Total automated tests passed: 7/7
- Temporary password variables cleared.

## 18. Manager Authorization and Tenant Isolation
- Manager authentication: PASSED
- Own organization access: HTTP 200 - PASSED
- Cross-organization access: HTTP 403 - PASSED
- Platform Admin access rejection: HTTP 403 - PASSED
- Manager automated test: 1/1 PASSED
- Total automated tests passed: 8/8

## 19. Team Member Authorization and Tenant Isolation
- Team Member authentication: PASSED
- Assigned tasks endpoint access: HTTP 200 - PASSED
- Cross-organization access: HTTP 403 - PASSED
- All organization tasks access rejection: PASSED
- Platform Admin access rejection: HTTP 403 - PASSED
- Team Member automated test: 1/1 PASSED
- Total automated tests passed: 9/9
- Temporary password variables cleared.

## 20. Auditor Authorization and Tenant Isolation
- Auditor authentication: PASSED
- Own organization dashboard: HTTP 200 - PASSED
- Cross-organization access: HTTP 403 - PASSED
- Restricted tasks access rejection: PASSED
- Platform Admin access rejection: HTTP 403 - PASSED
- Auditor automated test: 1/1 PASSED
- Total automated tests passed: 10/10
- Temporary password variables cleared.

## 21. Platform Administrator Authorization
- Administrator authentication: PASSED
- Administrator dashboard access: HTTP 200 - PASSED
- Organization statistics: PASSED
- User statistics: PASSED
- Project statistics: PASSED
- Administrator automated test: 1/1 PASSED

## 22. Automated Testing Summary
- Basic API tests: 6/6 PASSED
- Role-based tests: 5/5 PASSED
- Total automated tests: 11/11 PASSED
- All five roles tested successfully.
- Basic tenant isolation checks: PASSED
- Final assessment requirements verification pending.

## 23. Password Security Testing
- Incorrect password rejection: HTTP 401 - PASSED
- Security automated test: 1/1 PASSED
- Total automated tests passed: 12/12
- Previous password rejection and session
  invalidation verification remain pending.

## 24. Password Rotation and Session Security
- JWT token version implementation: VERIFIED
- Database token version comparison: VERIFIED
- Password rotation token version increment: VERIFIED
- Incorrect password rejection: PASSED
- Previous password rejection: Pending runtime verification
- Old session rejection: Pending runtime verification

## 25. Actual Task Data Filtering Verification
- Logged-in Team Member ID: 3
- Organization ID: 1
- Returned tasks: 2
- All returned tasks match organization ID: PASSED
- All returned tasks match assigned user ID: PASSED
- SQL organization filtering: VERIFIED
- SQL assigned user filtering: VERIFIED
- Actual API response filtering: PASSED

## 26. Auditor Read-Only Verification
- Auditor dashboard access: PASSED
- Cross-organization access rejection: PASSED
- Restricted endpoint access rejection: PASSED
- CRUD mutation endpoints not found in server.js.
- Auditor mutation testing deferred until CRUD
  endpoints are implemented.

## 27. Consolidated Automated Testing Report
- Total test files: 7
- Total automated tests: 12
- Passed: 12
- Failed: 0
- Skipped: 0
- Cancelled: 0
- Test pass rate: 100%
- Execution time: 4.49 seconds
- Evidence: docs/Consolidated-Test-Report.txt
- Consolidated automated testing: PASSED

## 28. Frontend Automated Testing

- FormInput component: 6 tests passed.
- Login page: 5 tests passed.
- Total frontend tests: 11 passed.
- Total backend tests: 12 passed.
- Combined automated tests: 23 passed.

## 29. Professional Branding

- WorkSphere website title and metadata.
- Custom SVG favicon.
- Consistent dashboard design and color theme.

## 30. API Configuration

- Central API configuration in lib/api.ts.
- Environment variable: NEXT_PUBLIC_API_BASE_URL.
- All six frontend pages use the central configuration.
- Local backend connectivity verified.

## 31. Final Technical Verification

- Production build: Passed.
- TypeScript validation: Passed.
- Static page generation: 10/10.
- Backend health: Running.
- PostgreSQL database: Connected.
- Organization Owner login and project data: Verified.

## 32. Submission Preparation

- GitHub repository preparation: Pending.
- Live deployment: Pending.
- Final submission evidence: Pending.


## 33. Database Setup and Reproducibility

- PostgreSQL schema exported successfully.
- Database schema stored in backend/database/schema.sql.
- Demo seed script stored in backend/database/seed.js.
- Password hashing uses bcryptjs.
- No hardcoded demo password in the seed script.
- Separate assessment testing database created.
- All five database tables restored successfully.
- Seed script executed successfully.
- Original application database remained unchanged.

### Verified Demo Records

- Organizations: 2
- Users: 5
- Organization memberships: 5
- Projects: 2
- Tasks: 3

### Verified Roles

- Platform administrator
- Organization owner
- Project manager
- Team member
- Auditor

Database schema restoration and demo data verification: PASSED.

## 34. Fresh Database Login and Security Verification

- Database schema restoration: PASSED
- Demo data seeding: PASSED
- Password hash verification: PASSED
- All five role-based login checks: PASSED
- Incorrect password rejection: PASSED
- Own organization access: PASSED
- Cross-tenant access rejection: PASSED

### Consolidated Testing Results

- Backend automated tests: 12/12
- Frontend automated tests: 11/11
- Fresh database login checks: 5/5
- Fresh database security checks: 3/3
- Total: 31/31 checks passed

Evidence: docs/Fresh-Database-Test-Report.txt

## 35. Cloud Deployment Preparation

- Dynamic backend port configured.
- Cloud-compatible server host configured.
- Backend npm start script added.
- Environment-based CORS configured.
- Cloud PostgreSQL connection support added.
- Local database connectivity verified.

Status: Local verification passed.
Actual cloud deployment and live verification pending.


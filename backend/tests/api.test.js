const { test } = require("node:test");
const assert = require("node:assert/strict");

const BASE_URL = "http://localhost:5000";

test("Backend and database health check", async () => {
    const response = await fetch(`${BASE_URL}/api/health`);
    assert.equal(response.status, 200);

    const data = await response.json();
    assert.equal(data.server, "Running");
    assert.equal(data.database, "Connected");
});

const protectedRoutes = [
    "/api/projects?organization_id=1",
    "/api/tasks?organization_id=1",
    "/api/my-tasks?organization_id=1",
    "/api/auditor/dashboard?organization_id=1",
    "/api/platform-admin/dashboard"
];

for (const route of protectedRoutes) {
    test(`Reject unauthenticated access: ${route}`, async () => {
        const response = await fetch(`${BASE_URL}${route}`);
        assert.equal(response.status, 401);
    });
}

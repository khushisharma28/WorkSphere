const { test } = require("node:test");
const assert = require("node:assert/strict");

const BASE_URL = "http://localhost:5000";

test("Auditor role and tenant isolation", async () => {
    const login = await fetch(`${BASE_URL}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: "auditor@example.com",
            password: process.env.TEST_AUDITOR_PASSWORD
        })
    });

    assert.equal(login.status, 200);

    const data = await login.json();

    const headers = {
        Authorization: `Bearer ${data.token}`
    };

    const own = await fetch(
        `${BASE_URL}/api/auditor/dashboard?organization_id=1`,
        { headers }
    );
    assert.equal(own.status, 200);

    const other = await fetch(
        `${BASE_URL}/api/auditor/dashboard?organization_id=2`,
        { headers }
    );
    assert.equal(other.status, 403);

    const tasks = await fetch(
        `${BASE_URL}/api/tasks?organization_id=1`,
        { headers }
    );
    assert.equal(tasks.status, 403);

    const admin = await fetch(
        `${BASE_URL}/api/platform-admin/dashboard`,
        { headers }
    );
    assert.equal(admin.status, 403);
});

const { test } = require("node:test");
const assert = require("node:assert/strict");

const BASE_URL = "http://localhost:5000";

test("Platform Administrator authorization", async () => {
    const login = await fetch(`${BASE_URL}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: process.env.TEST_ADMIN_EMAIL,
            password: process.env.TEST_ADMIN_PASSWORD
        })
    });

    assert.equal(login.status, 200);

    const data = await login.json();

    assert.ok(data.token);

    const headers = {
        Authorization: `Bearer ${data.token}`
    };

    const dashboard = await fetch(
        `${BASE_URL}/api/platform-admin/dashboard`,
        { headers }
    );

    assert.equal(dashboard.status, 200);

    const result = await dashboard.json();

    assert.ok(result.totalOrganizations >= 2);
    assert.ok(result.totalUsers >= 5);
    assert.ok(result.totalProjects >= 2);
    assert.ok(Array.isArray(result.recentOrganizations));
});

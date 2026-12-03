const { test } = require("node:test");
const assert = require("node:assert/strict");

test("Reject incorrect password", async () => {
    const response = await fetch(
        "http://localhost:5000/api/login",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: "owner@example.com",
                password: "InvalidTestPassword123"
            })
        }
    );

    assert.equal(response.status, 401);
});

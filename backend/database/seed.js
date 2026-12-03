const bcrypt = require("bcryptjs");
const pool = require("../db");

async function seed() {
  const password = process.env.DEMO_PASSWORD;

  if (!password || password.length < 12) {
    throw new Error("Set DEMO_PASSWORD with at least 12 characters");
  }

  const hash = await bcrypt.hash(password, 12);
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const existing = await client.query(
      "SELECT COUNT(*) FROM organizations"
    );

    if (Number(existing.rows[0].count) !== 0) {
      throw new Error("Seed requires an empty database");
    }

    const org1 = await client.query(
      "INSERT INTO organizations(name) VALUES($1) RETURNING id",
      ["Tech Solutions"]
    );

    const org2 = await client.query(
      "INSERT INTO organizations(name) VALUES($1) RETURNING id",
      ["Digital Innovations"]
    );

    const firstOrg = org1.rows[0].id;
    const secondOrg = org2.rows[0].id;

    const users = [
      ["Demo Admin", "admin@example.com", "platform_admin", firstOrg],
      ["Demo Owner", "owner@example.com", "organization_owner", firstOrg],
      ["Demo Manager", "manager@example.com", "project_manager", secondOrg],
      ["Demo Member", "member@example.com", "team_member", firstOrg],
      ["Demo Auditor", "auditor@example.com", "auditor", firstOrg],
    ];

    let memberId;

    for (const [name, email, role, orgId] of users) {
      const result = await client.query(
        "INSERT INTO users(name,email,password_hash) VALUES($1,$2,$3) RETURNING id",
        [name, email, hash]
      );

      const userId = result.rows[0].id;

      await client.query(
        "INSERT INTO organization_members(organization_id,user_id,role) VALUES($1,$2,$3)",
        [orgId, userId, role]
      );

      if (role === "team_member") {
        memberId = userId;
      }
    }

    const project = await client.query(
      "INSERT INTO projects(organization_id,name,status) VALUES($1,$2,$3) RETURNING id",
      [firstOrg, "Website Redesign", "In Progress"]
    );

    await client.query(
      "INSERT INTO projects(organization_id,name,status) VALUES($1,$2,$3)",
      [secondOrg, "Mobile App Development", "Pending"]
    );

    const tasks = [
      ["Design Homepage", "High", "Pending"],
      ["Create Login Page", "Medium", "In Progress"],
      ["Review Requirements", "Low", "Completed"],
    ];

    for (const [title, priority, status] of tasks) {
      await client.query(
        "INSERT INTO tasks(organization_id,project_id,assigned_to,title,priority,status) VALUES($1,$2,$3,$4,$5,$6)",
        [
          firstOrg,
          project.rows[0].id,
          status === "Completed" ? null : memberId,
          title,
          priority,
          status,
        ]
      );
    }

    await client.query("COMMIT");
    console.log("Demo database seeded successfully");

  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

seed()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => pool.end());


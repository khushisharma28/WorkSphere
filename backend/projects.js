const db = require("./db");

async function getProjectsByOrganization(organizationId) {
  const result = await db.query(
    "SELECT * FROM projects WHERE organization_id = $1 ORDER BY id",
    [organizationId]
  );

  return result.rows;
}

module.exports = { getProjectsByOrganization };

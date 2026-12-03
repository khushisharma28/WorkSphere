const db = require("./db");

async function getTasksByOrganization(organizationId) {
  const result = await db.query(
    `SELECT
        t.id,
        t.organization_id,
        t.project_id,
        t.assigned_to,
        t.title,
        t.priority,
        t.status,
        t.due_date,
        t.created_at,
        p.name AS project_name
     FROM tasks t
     JOIN projects p
       ON t.project_id = p.id
       AND t.organization_id = p.organization_id
     WHERE t.organization_id = $1
     ORDER BY t.id`,
    [organizationId]
  );

  return result.rows;
}

async function getTasksByUser(organizationId, userId) {
  const result = await db.query(
    `SELECT
      t.id,
      t.organization_id,
      t.project_id,
      t.assigned_to,
      t.title,
      t.priority,
      t.status,
      t.due_date,
      t.created_at,
      p.name AS project_name
    FROM tasks t
    JOIN projects p
      ON t.project_id = p.id
      AND t.organization_id = p.organization_id
    WHERE t.organization_id = $1
      AND t.assigned_to = $2
    ORDER BY t.id`,
    [organizationId, userId]
  );

  return result.rows;
}

module.exports = {
  getTasksByOrganization,
  getTasksByUser
};
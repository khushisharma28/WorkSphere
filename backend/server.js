const express = require("express");
const cors = require("cors");
const db = require("./db");
const { login, authenticate } = require("./auth");
const { getProjectsByOrganization } = require("./projects");
const { getTasksByOrganization, getTasksByUser } = require("./tasks");
const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:3000"
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "WorkSphere Backend is Running"
  });
});

app.get("/api/health", async (req, res) => {
  try {
    await db.query("SELECT 1");

    res.json({
      server: "Running",
      database: "Connected"
    });

  } catch (error) {
    res.status(500).json({
      message: "Database connection failed"
    });
  }
});

// Login API
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (typeof email !== "string" ||
        typeof password !== "string" ||
        !email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const result = await login(email, password);

    if (!result) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    res.json(result);

  } catch (error) {
    res.status(500).json({
      message: "Login failed"
    });
  }
});

// Protected Projects API
app.get("/api/projects", authenticate, async (req, res) => {
  try {
    const organizationId = Number(req.query.organization_id);

    if (!Number.isSafeInteger(organizationId) ||
        organizationId <= 0) {
      return res.status(400).json({
        message: "Valid organization ID required"
      });
    }

    const membership = await db.query(
      `SELECT role FROM organization_members
       WHERE user_id = $1 AND organization_id = $2`,
      [req.user.userId, organizationId]
    );

    if (membership.rows.length === 0) {
      return res.status(403).json({
        message: "Access denied"
      });
    }

    const projects = await getProjectsByOrganization(
      organizationId
    );

    res.json(projects);

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch projects"
    });
  }
});
app.get("/api/tasks", authenticate, async (req, res) => {
  try {
    const organizationId = Number(req.query.organization_id);

    if (!Number.isSafeInteger(organizationId) || organizationId <= 0) {
      return res.status(400).json({
        message: "Valid organization ID required"
      });
    }

    const membership = await db.query(
      `SELECT role FROM organization_members
       WHERE user_id = $1 AND organization_id = $2`,
      [req.user.userId, organizationId]
    );

    if (
      membership.rows.length === 0 ||
      !["organization_owner", "project_manager"].includes( 
        membership.rows[0].role
      )
    ) {
      return res.status(403).json({
        message: "Access denied"
      });
    }

    const tasks = await getTasksByOrganization(organizationId);

    res.json(tasks);

  } catch (error) {
    console.error("Tasks API error:", error.message);

    res.status(500).json({
      message: "Failed to fetch tasks"
    });
  }
});
app.get("/api/my-tasks", authenticate, async (req, res) => {
  try {
    const organizationId = Number(req.query.organization_id);

    if (!Number.isSafeInteger(organizationId) || organizationId <= 0) {
      return res.status(400).json({
        message: "Valid organization ID required"
      });
    }

    const userId = req.user.userId;

    const membership = await db.query(
      `SELECT role FROM organization_members
       WHERE user_id = $1 AND organization_id = $2`,
      [userId, organizationId]
    );

    if (
      membership.rows.length === 0 ||
      membership.rows[0].role !== "team_member"
    ) {
      return res.status(403).json({
        message: "Access denied"
      });
    }

    const tasks = await getTasksByUser(
      organizationId,
      userId
    );

    res.json(tasks);

  } catch (error) {
    console.error("My Tasks API error:", error.message);

    res.status(500).json({
      message: "Failed to fetch assigned tasks"
    });
  }
});
// Auditor Read-Only Dashboard API

app.get("/api/auditor/dashboard", authenticate, async (req, res) => {
  try {
    const organizationId = Number(req.query.organization_id);
    const userId = req.user.userId;

    if (!Number.isSafeInteger(organizationId) || organizationId <= 0) {
      return res.status(400).json({
        message: "Valid organization ID required"
      });
    }

    const membership = await db.query(
      `SELECT role FROM organization_members
       WHERE user_id = $1 AND organization_id = $2`,
      [userId, organizationId]
    );

    if (
      membership.rows.length === 0 ||
      membership.rows[0].role !== "auditor"
    ) {
      return res.status(403).json({
        message: "Access denied"
      });
    }

    const projects = await getProjectsByOrganization(
      organizationId
    );

    const tasks = await getTasksByOrganization(
      organizationId
    );

    const completed = tasks.filter(
      task => task.status.toLowerCase() === "completed"
    ).length;

    const pending = tasks.filter(
      task => task.status.toLowerCase() === "pending"
    ).length;

    const inProgress = tasks.filter(
      task => task.status.toLowerCase() === "in progress"
    ).length;

    res.json({
      access: "Read Only",
      organizationId,
      summary: {
        totalProjects: projects.length,
        totalTasks: tasks.length,
        completedTasks: completed,
        pendingTasks: pending,
        inProgressTasks: inProgress,
        completionRate: tasks.length
          ? Math.round((completed / tasks.length) * 100)
          : 0
      },
      projects,
      tasks
    });

  } catch (error) {
    console.error("Auditor API Error:", error.message);

    res.status(500).json({
      message: "Failed to load auditor dashboard"
    });
  }
});

 
// Protected Platform Admin API

app.get("/api/platform-admin/dashboard", authenticate, async (req, res) => {
  try {
    const membership = await db.query(
      `SELECT role FROM organization_members
       WHERE user_id = $1 AND role = $2`,
      [req.user.userId, "platform_admin"]
    );

    if (membership.rows.length === 0) {
      return res.status(403).json({
        message: "Access denied"
      });
    }

    const organizations = await db.query(
      "SELECT COUNT(*) AS total FROM organizations"
    );

    const users = await db.query(
      "SELECT COUNT(*) AS total FROM users"
    );

    const projects = await db.query(
      "SELECT COUNT(*) AS total FROM projects"
    );

    const activeProjects = await db.query(
      `SELECT COUNT(*) AS total FROM projects
       WHERE LOWER(status) = 'in progress'`
    );

    const recentOrganizations = await db.query(
      `SELECT id, name, created_at
       FROM organizations
       ORDER BY created_at DESC
       LIMIT 5`
    );

    res.json({
      role: "platform_admin",
      totalOrganizations: Number(organizations.rows[0].total),
      totalUsers: Number(users.rows[0].total),
      totalProjects: Number(projects.rows[0].total),
      activeProjects: Number(activeProjects.rows[0].total),
      recentOrganizations: recentOrganizations.rows
    });

  } catch (error) {
    console.error("Platform Admin API Error:", error.message);

    res.status(500).json({
      message: "Failed to load platform dashboard"
    });
  }
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`WorkSphere Server running on port ${PORT}`);
});



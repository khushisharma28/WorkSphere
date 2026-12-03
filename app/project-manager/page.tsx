"use client";
import { API_BASE_URL } from "../../lib/api";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "../../components/DashboardLayout";
import KPICard from "../../components/KPICard";

type Project = {
  id: number;
  organization_id: number;
  name: string;
  status: string;
};
type Task = {
  id: number;
  organization_id: number;
  project_id: number;
  title: string;
  priority: string;
  status: string;
  project_name: string;
};
export default function ProjectManager() {
  const router = useRouter();

  const [projects, setProjects] = useState<Project[]>([]);
  const [userName, setUserName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
const [tasks, setTasks] = useState<Task[]>([]);
  useEffect(() => {
    async function loadProjects() {
      try {
        const token = sessionStorage.getItem("token");
        const user = sessionStorage.getItem("user");
        const organizationId =
          sessionStorage.getItem("organization_id");

        if (!token || !user || !organizationId) {
          router.replace("/login");
          return;
        }

        const userData = JSON.parse(user);

        const membership = userData.memberships?.find(
          (m: { organization_id: number; role: string }) =>
            String(m.organization_id) === organizationId &&
            m.role === "project_manager"
        );

        if (!membership) {
          router.replace("/login");
          return;
        }

        setUserName(userData.name);

        const response = await fetch(
          `${API_BASE_URL}/api/projects?organization_id=${organizationId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.status === 401) {
          sessionStorage.removeItem("token");
          sessionStorage.removeItem("user");
          sessionStorage.removeItem("organization_id");
          router.replace("/login");
          return;
        }

        if (!response.ok) {
          throw new Error("Unable to load projects");
        }

        const data = await response.json();
        setProjects(data);
const tasksResponse = await fetch(
  `${API_BASE_URL}/api/tasks?organization_id=${organizationId}`,
  {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);

if (!tasksResponse.ok) {
  setError("Unable to load task data.");
} else {
  const tasksData = await tasksResponse.json();
  setTasks(tasksData);
}
      } catch {
        setError("Unable to load project data.");
      } finally {
        setLoading(false);
      }
    }

    loadProjects();
  }, [router]);

  function logout() {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("organization_id");
    router.replace("/login");
  }

  const completed = projects.filter(
    (p) => p.status?.toLowerCase() === "completed"
  ).length;

  const pending = projects.filter(
    (p) => p.status?.toLowerCase() === "pending"
  ).length;

  const inProgress = projects.filter(
    (p) => p.status?.toLowerCase() === "in progress"
  ).length;

  const stats = [
    { label: "Organization Projects", value: projects.length },
    { label: "In Progress", value: inProgress },
    { label: "Completed Projects", value: completed },
    { label: "Pending Projects", value: pending },
  ];

  if (loading) {
    return (
      <div className="p-10 text-center">
        Loading dashboard...
      </div>
    );
  }

  return (
    <DashboardLayout
      title="Project Manager Dashboard"
      role="Project Manager"
      userName={userName}
      navigation={[
        { label: "Dashboard", href: "/project-manager" }
      ]}
      onLogout={logout}
    >
      <section className="mb-8 rounded-2xl bg-gradient-to-r from-slate-900 to-blue-700 p-8 text-white shadow-lg">
        <p className="mb-2 text-sm text-blue-200">
          WORKSPHERE PROJECT MANAGEMENT
        </p>
        <h1 className="text-3xl font-bold">
          Welcome, {userName}
        </h1>
        <p className="mt-3 text-blue-100">
          Manage projects, monitor tasks and track delivery progress.
        </p>
      </section>

      {error && (
        <div role="alert" className="mb-6 rounded-xl bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <KPICard
          title="Total Projects"
          value={projects.length}
          icon="📁"
          description="Organization projects"
          color="blue"
        />

        <KPICard
          title="In Progress"
          value={projects.filter(p => p.status?.toLowerCase() === "in progress").length}
          icon="📊"
          description="Currently active projects"
          color="cyan"
        />

        <KPICard
          title="Pending Projects"
          value={projects.filter(p => p.status?.toLowerCase() === "pending").length}
          icon="⏳"
          description="Projects awaiting progress"
          color="purple"
        />

        <KPICard
          title="Completed Projects"
          value={projects.filter(p => p.status?.toLowerCase() === "completed").length}
          icon="✓"
          description="Successfully completed"
          color="green"
        />
      </div>

      <section className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="p-6">
          <h2 className="text-xl font-bold">Organization Projects</h2>
          <p className="mt-1 text-sm text-slate-500">
            Monitor project status and progress
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="p-4">Project ID</th>
                <th className="p-4">Project Name</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {projects.map(project => (
                <tr key={project.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="p-4">#{project.id}</td>
                  <td className="p-4 font-semibold">{project.name}</td>
                  <td className="p-4">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">
                      {project.status}
                    </span>
                  </td>
                </tr>
              ))}
              {projects.length === 0 && (
                <tr>
                  <td colSpan={3} className="p-6 text-center text-slate-500">
                    No projects found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="p-6">
          <h2 className="text-xl font-bold">Project Tasks</h2>
          <p className="mt-1 text-sm text-slate-500">
            Monitor task priorities and delivery status
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="p-4">Task Name</th>
                <th className="p-4">Project</th>
                <th className="p-4">Priority</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map(task => (
                <tr key={task.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="p-4 font-semibold">{task.title}</td>
                  <td className="p-4">{task.project_name}</td>
                  <td className="p-4">
                    <span className="rounded-full bg-amber-50 px-3 py-1 text-amber-700">
                      {task.priority}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">
                      {task.status}
                    </span>
                  </td>
                </tr>
              ))}
              {tasks.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-6 text-center text-slate-500">
                    No tasks found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </DashboardLayout>
  );
}


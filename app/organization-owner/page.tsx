"use client";
import { API_BASE_URL } from "../../lib/api";

import KPICard from "../../components/KPICard";

import DashboardLayout from "../../components/DashboardLayout";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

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
export default function OrganizationOwner() {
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
            m.role === "organization_owner"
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

  const inProgress = projects.filter(
    (p) => p.status?.toLowerCase() === "in progress"
  ).length;

  const pending = projects.filter(
    (p) => p.status?.toLowerCase() === "pending"
  ).length;

  const stats = [
    { label: "Total Projects", value: projects.length },
    { label: "In Progress", value: inProgress },
    { label: "Pending Projects", value: pending },
    { label: "Completed Projects", value: completed },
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
      title="Organization Dashboard"
      role="Organization Owner"
      userName={userName}
      navigation={[
        { label: "Dashboard", href: "/organization-owner" }
      ]}
      onLogout={logout}
    >
      <section className="mb-8 rounded-2xl bg-gradient-to-r from-slate-900 to-blue-700 p-8 text-white shadow-lg">
        <p className="mb-2 text-sm text-blue-200">
          WORKSPHERE ORGANIZATION
        </p>

        <h1 className="text-3xl font-bold">
          Welcome, {userName}
        </h1>

        <p className="mt-3 text-blue-100">
          Manage your projects, monitor tasks and track team performance.
        </p>
      </section>

      {error ? (
        <div role="alert" className="rounded-xl bg-red-50 p-5 text-red-700">
          {error}
        </div>
      ) : (
        <>
          <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

            <KPICard
              title="Total Projects"
              value={projects.length}
              icon="📁"
              color="blue"
              description="Organization projects"
            />

            <KPICard
              title="In Progress"
              value={inProgress}
              icon="📊"
              color="cyan"
              description="Currently active projects"
            />

            <KPICard
              title="Pending Projects"
              value={pending}
              icon="⏳"
              color="purple"
              description="Projects awaiting progress"
            />

            <KPICard
              title="Completed Projects"
              value={completed}
              icon="✓"
              color="green"
              description="Successfully completed"
            />

          </div>

          <section className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="border-b p-6">
              <h2 className="text-xl font-bold">
                Organization Projects
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Monitor all projects in your organization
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
                  {projects.map((project) => (
                    <tr key={project.id} className="border-t hover:bg-slate-50">
                      <td className="p-4">#{project.id}</td>
                      <td className="p-4 font-semibold">
                        {project.name}
                      </td>
                      <td className="p-4">
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                          {project.status}
                        </span>
                      </td>
                    </tr>
                  ))}

                  {projects.length === 0 && (
                    <tr>
                      <td colSpan={3} className="p-8 text-center text-slate-500">
                        No projects found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="border-b p-6">
              <h2 className="text-xl font-bold">
                Organization Tasks
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Track assigned work and task priorities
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
                  {tasks.map((task) => (
                    <tr key={task.id} className="border-t hover:bg-slate-50">
                      <td className="p-4 font-semibold">
                        {task.title}
                      </td>
                      <td className="p-4">
                        {task.project_name}
                      </td>
                      <td className="p-4">
                        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
                          {task.priority}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                          {task.status}
                        </span>
                      </td>
                    </tr>
                  ))}

                  {tasks.length === 0 && (
                    <tr>
                      <td colSpan={4} className="p-8 text-center text-slate-500">
                        No tasks found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </DashboardLayout>
  );
}


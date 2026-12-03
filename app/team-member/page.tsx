"use client";

import { API_BASE_URL } from "../../lib/api";
import { useEffect, useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import KPICard from "../../components/KPICard";
import { useRouter } from "next/navigation";

type Task = {
  id: number;
  title: string;
  project_name: string;
  priority: string;
  status: string;
};

export default function TeamMember() {
  const router = useRouter();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchTasks() {
      try {
        const token = sessionStorage.getItem("token");
        const user = sessionStorage.getItem("user");
        const organizationId =
          sessionStorage.getItem("organization_id");

        if (!token || !user || !organizationId) {
          router.replace("/login");
          return;
        }

        setName(JSON.parse(user).name);

        const response = await fetch(
          `${API_BASE_URL}/api/my-tasks?organization_id=${encodeURIComponent(organizationId)}`,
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

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to fetch tasks"
          );
        }

        setTasks(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load tasks"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchTasks();
  }, [router]);

  function logout() {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("organization_id");
    router.replace("/login");
  }

  const total = tasks.length;

  const completed = tasks.filter(
    (task) => task.status.toLowerCase() === "completed"
  ).length;

  const inProgress = tasks.filter(
    (task) =>
      task.status.toLowerCase().replace(/_/g, " ") ===
      "in progress"
  ).length;

  const pending = tasks.filter(
    (task) => task.status.toLowerCase() === "pending"
  ).length;

  const progress =
    total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <DashboardLayout
      title="Team Member Dashboard"
      role="Team Member"
      userName={name}
      navigation={[
        { label: "Dashboard", href: "/team-member" },
        { label: "My Tasks", href: "#my-tasks" },
        { label: "Work Progress", href: "#progress" },
      ]}
      onLogout={logout}
    >
      <section className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-600 p-8 text-white shadow-lg">
        <p className="text-sm font-medium text-blue-100">
          YOUR PERSONAL WORKSPACE
        </p>
        <h2 className="mt-3 text-3xl font-bold">
          Welcome, {name}
        </h2>
        <p className="mt-2 text-blue-100">
          Manage your assigned tasks and track your work progress.
        </p>
      </section>

      {loading ? (
        <div className="mt-6 rounded-xl bg-white p-8 text-slate-500">
          Loading your tasks...
        </div>
      ) : error ? (
        <div role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
          {error}
        </div>
      ) : (
        <>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <KPICard
              title="Assigned Tasks"
              value={total}
              icon="📋"
              color="blue"
              description="All assigned tasks"
            />
            <KPICard
              title="Completed Tasks"
              value={completed}
              icon="✓"
              color="green"
              description="Successfully completed"
            />
            <KPICard
              title="In Progress"
              value={inProgress}
              icon="⏳"
              color="purple"
              description="Currently working on"
            />
            <KPICard
              title="Pending Tasks"
              value={pending}
              icon="📌"
              color="cyan"
              description="Waiting to be started"
            />
          </div>

          <section id="my-tasks" className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-900">
                My Assigned Tasks
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                View your tasks, projects and priorities.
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
                    <tr key={task.id} className="border-b border-slate-100 hover:bg-blue-50">
                      <td className="p-4 font-semibold text-slate-800">
                        {task.title}
                      </td>
                      <td className="p-4 text-slate-600">
                        {task.project_name}
                      </td>
                      <td className="p-4">
                        <span className="rounded-full bg-amber-50 px-3 py-1 font-medium text-amber-700">
                          {task.priority}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`rounded-full px-3 py-1 font-medium ${
                          task.status.toLowerCase() === "completed"
                            ? "bg-green-100 text-green-700"
                            : "bg-blue-100 text-blue-700"
                        }`}>
                          {task.status}
                        </span>
                      </td>
                    </tr>
                  ))}

                  {tasks.length === 0 && (
                    <tr>
                      <td colSpan={4} className="p-10 text-center text-slate-500">
                        No assigned tasks found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section id="progress" className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900">
              My Work Progress
            </h2>

            <div className="mt-5 flex items-center justify-between">
              <p className="text-slate-500">
                {completed} of {total} tasks completed
              </p>
              <span className="text-2xl font-bold text-green-600">
                {progress}%
              </span>
            </div>

            <div
              role="progressbar"
              aria-label="Task completion"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              className="mt-4 h-4 overflow-hidden rounded-full bg-slate-100"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-green-500 to-emerald-600"
                style={{ width: `${progress}%` }}
              />
            </div>
          </section>
        </>
      )}
    </DashboardLayout>
  );
}




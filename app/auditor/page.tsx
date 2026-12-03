"use client";
import { API_BASE_URL } from "../../lib/api";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "../../components/DashboardLayout";
import KPICard from "../../components/KPICard";

type DashboardData = {
  access: string;
  organizationId: number;
  summary: {
    totalProjects: number;
    totalTasks: number;
    completedTasks: number;
    pendingTasks: number;
    inProgressTasks: number;
    completionRate: number;
  };
  projects: {
    id: number;
    name: string;
    status: string;
  }[];
  tasks: {
    id: number;
    title: string;
    project_name: string;
    priority: string;
    status: string;
  }[];
};

export default function AuditorDashboard() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = sessionStorage.getItem("token");
    const user = sessionStorage.getItem("user");
    const orgId = sessionStorage.getItem("organization_id");

    if (!token || !user || !orgId) {
      router.replace("/login");
      return;
    }

    setName(JSON.parse(user).name);

    fetch(
      `${API_BASE_URL}/api/auditor/dashboard?organization_id=${orgId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
      .then(async (response) => {
        if (response.status === 401) {
          router.replace("/login");
          return;
        }

        if (!response.ok) {
          throw new Error("Unable to access Auditor Dashboard");
        }

        setData(await response.json());
      })
      .catch((err) => setError(err.message));
  }, [router]);

  function logout() {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("organization_id");
    router.replace("/login");
  }

  function statusColor(status: string) {
    switch (status?.toLowerCase()) {
      case "completed":
        return "bg-emerald-500/10 text-emerald-700";
      case "in progress":
        return "bg-blue-500/10 text-blue-700";
      default:
        return "bg-amber-500/10 text-amber-700";
    }
  }

  const summary = data?.summary;



  const completed = summary?.completedTasks ?? 0;
  const inProgress = summary?.inProgressTasks ?? 0;
  const pending = summary?.pendingTasks ?? 0;
  const total = summary?.totalTasks ?? 0;

  const completedPercent = total ? (completed / total) * 100 : 0;
  const progressPercent = total ? (inProgress / total) * 100 : 0;
  const pendingPercent = total ? (pending / total) * 100 : 0;

  return (
    <DashboardLayout
      title="Auditor Dashboard"
      role="Auditor"
      userName={name}
      navigation={[
        { label: "Overview", href: "/auditor" },
        { label: "Projects", href: "#projects" },
        { label: "Task Monitoring", href: "#tasks" },
        { label: "Analytics", href: "#analytics" },
        { label: "Access & Security", href: "#security" },
      ]}
      onLogout={logout}
    >
      <section className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-600 p-8 text-white shadow-lg">
        <p className="text-sm font-medium text-blue-100">
          AUDITOR WORKSPACE
        </p>
        <h2 className="mt-3 text-3xl font-bold">
          Welcome, {name}
        </h2>
        <p className="mt-2 text-blue-100">
          Monitor organization projects, tasks and performance.
        </p>
        <span className="mt-4 inline-block rounded-full bg-white/20 px-4 py-2 text-sm">
          Read-Only Access
        </span>
      </section>


        {error ? (
          <div className="rounded-xl border border-red-500/30 p-5 text-red-700">
            {error}
          </div>
        ) : !data ? (
          <p className="text-slate-600">
            Loading dashboard...
          </p>
        ) : (
          <>
                        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              <KPICard title="Total Projects" value={summary?.totalProjects ?? 0} icon="📁" color="blue" description="Organization projects" />
              <KPICard title="Total Tasks" value={summary?.totalTasks ?? 0} icon="📋" color="purple" description="All organization tasks" />
              <KPICard title="Completed Tasks" value={completed} icon="✓" color="green" description="Successfully completed" />
              <KPICard title="Pending Tasks" value={pending} icon="◷" color="cyan" description="Waiting to be started" />
            </div>
{/* Analytics */}
            <section id="analytics" className="mt-8 grid gap-6 xl:grid-cols-2">

              <div className="rounded-2xl border border-slate-200 bg-white p-6">

                <h3 className="text-xl font-semibold">
                  Task Distribution
                </h3>

                <p className="mt-1 text-sm text-slate-600">
                  Organization task status
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-8">

                  <div
                    className="flex h-44 w-44 items-center justify-center rounded-full"
                    style={{
                      background: total
                        ? `conic-gradient(
                            #10b981 0% ${completedPercent}%,
                            #3b82f6 ${completedPercent}% ${completedPercent + progressPercent}%,
                            #f59e0b ${completedPercent + progressPercent}% ${completedPercent + progressPercent + pendingPercent}%,
                            #334155 ${completedPercent + progressPercent + pendingPercent}% 100%
                          )`
                        : "#334155",
                    }}
                  >
                    <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-white">
                      <span className="text-3xl font-bold">
                        {summary?.completionRate}%
                      </span>
                      <span className="text-xs text-slate-600">
                        Completed
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4 text-sm">
                    <p className="text-emerald-700">
                      ● Completed: {completed}
                    </p>
                    <p className="text-blue-700">
                      ● In Progress: {inProgress}
                    </p>
                    <p className="text-amber-700">
                      ● Pending: {pending}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">

                <h3 className="text-xl font-semibold">
                  Performance Overview
                </h3>

                {[
                  {
                    label: "Completed",
                    value: completedPercent,
                    color: "bg-emerald-500",
                  },
                  {
                    label: "In Progress",
                    value: progressPercent,
                    color: "bg-blue-500",
                  },
                  {
                    label: "Pending",
                    value: pendingPercent,
                    color: "bg-amber-500",
                  },
                ].map((item) => (
                  <div key={item.label} className="mt-7">
                    <div className="mb-2 flex justify-between text-sm">
                      <span>{item.label}</span>
                      <span>{Math.round(item.value)}%</span>
                    </div>

                    <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${item.color}`}
                        style={{ width: `${item.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Projects */}
            <section id="projects" className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">

              <h3 className="text-xl font-semibold">
                Project Monitoring
              </h3>

              <div className="mt-5 space-y-4">
                {data.projects.map((project) => (
                  <div
                    key={project.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-5"
                  >
                    <div>
                      <h4 className="font-semibold">
                        {project.name}
                      </h4>

                      <p className="mt-1 text-xs text-slate-500">
                        Project ID: {project.id}
                      </p>
                    </div>

                    <span className={`rounded-full px-3 py-1 text-xs ${statusColor(project.status)}`}>
                      {project.status}
                    </span>
                  </div>
                ))}

                {data.projects.length === 0 && (
                  <p className="text-slate-600">No projects found.</p>
                )}
              </div>
            </section>

            {/* Task Table */}
            <section id="tasks" className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">

              <h3 className="text-xl font-semibold">
                Task Monitoring
              </h3>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full whitespace-nowrap text-left text-sm">

                  <thead className="border-b border-slate-200 text-slate-600">
                    <tr>
                      <th className="p-4">Task Name</th>
                      <th className="p-4">Project</th>
                      <th className="p-4">Priority</th>
                      <th className="p-4">Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {data.tasks.map((task) => (
                      <tr
                        key={task.id}
                        className="border-b border-slate-200 hover:bg-slate-100/50"
                      >
                        <td className="p-4 font-medium">
                          {task.title}
                        </td>
                        <td className="p-4 text-slate-600">
                          {task.project_name}
                        </td>
                        <td className="p-4">
                          {task.priority}
                        </td>
                        <td className="p-4">
                          <span className={`rounded-full px-3 py-1 text-xs ${statusColor(task.status)}`}>
                            {task.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {data.tasks.length === 0 && (
                  <p className="p-4 text-slate-600">No tasks found.</p>
                )}
              </div>
            </section>

            {/* Security */}
            <section id="security" className="mt-8 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6">

              <h3 className="text-xl font-semibold text-emerald-700">
                Access & Security
              </h3>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <div>
                  <p className="text-sm text-slate-600">Access Level</p>
                  <p className="mt-2 font-semibold">{data.access}</p>
                </div>

                <div>
                  <p className="text-sm text-slate-600">Organization ID</p>
                  <p className="mt-2 font-semibold">{data.organizationId}</p>
                </div>

                <div>
                  <p className="text-sm text-slate-600">Authentication</p>
                  <p className="mt-2 font-semibold text-emerald-700">
                    Verified
                  </p>
                </div>
              </div>
            </section>

            
          </>
        )}
      </DashboardLayout>
  );
}




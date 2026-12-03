"use client";

import { API_BASE_URL } from "../../lib/api";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "../../components/DashboardLayout";
import KPICard from "../../components/KPICard";
type Organization = {
  id: number;
  name: string;
  created_at: string;
};

type DashboardData = {
  role: string;
  totalOrganizations: number;
  totalUsers: number;
  totalProjects: number;
  activeProjects: number;
  recentOrganizations: Organization[];
};

export default function PlatformAdmin() {
  const router = useRouter();

  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadDashboard() {
      const token = sessionStorage.getItem("token");
      const savedUser = sessionStorage.getItem("user");

      if (!token || !savedUser) {
        router.replace("/login");
        return;
      }

      try {
        const user = JSON.parse(savedUser);
        const role = user.memberships?.[0]?.role;

        if (role !== "platform_admin") {
          router.replace("/login");
          return;
        }

        const response = await fetch(
          `${API_BASE_URL}/api/platform-admin/dashboard`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            cache: "no-store",
            signal: controller.signal,
          }
        );

        if (response.status === 401 || response.status === 403) {
          sessionStorage.removeItem("token");
          sessionStorage.removeItem("user");
          sessionStorage.removeItem("organization_id");
          router.replace("/login");
          return;
        }

        if (!response.ok) {
          throw new Error("Failed to load dashboard");
        }

        const result = await response.json();
        setData(result);

      } catch {
        if (!controller.signal.aborted) {
          setError("Unable to load dashboard. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => controller.abort();
  }, [router]);

  function logout() {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("organization_id");
    router.replace("/login");
  }

  const menu = [
    "Dashboard",
    "Organizations",
    "Users",
    "Analytics",
    "Audit Logs",
    "Settings",
  ];

  const stats = [
    {
      title: "Total Organizations",
      value: data?.totalOrganizations,
      color: "text-blue-600",
    },
    {
      title: "Total Users",
      value: data?.totalUsers,
      color: "text-purple-600",
    },
    {
      title: "Total Projects",
      value: data?.totalProjects,
      color: "text-indigo-600",
    },
    {
      title: "Active Projects",
      value: data?.activeProjects,
      color: "text-green-600",
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 text-blue-600">
        Loading WorkSphere Dashboard...
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-100 text-slate-900">
        <p className="text-red-600">
          {error || "Dashboard unavailable"}
        </p>

        <button
          onClick={() => window.location.reload()}
          className="rounded-lg bg-blue-600 px-5 py-3 text-white"
        >
          Try Again
        </button>

        <button onClick={logout}>
          Back to Login
        </button>
      </div>
    );
  }

  return (
    <DashboardLayout
      title="Platform Admin Dashboard"
      role="Platform Administrator"
      userName="Platform Admin"
      navigation={[
        { label: "Dashboard", href: "/platform-admin" }
      ]}
      onLogout={logout}
    >
      <section className="mb-8 rounded-2xl bg-gradient-to-r from-slate-900 to-blue-700 p-8 text-white shadow-lg">
        <p className="mb-2 text-sm text-blue-200">
          WORKSPHERE ADMINISTRATION
        </p>
        <h1 className="text-3xl font-bold">
          Welcome, Administrator
        </h1>
        <p className="mt-3 text-blue-100">
          Monitor organizations, users and project performance
          across your platform.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <KPICard
          title="Total Organizations"
          value={data.totalOrganizations}
          color="blue"
          icon="🏢"
          description="Registered organizations"
        />

        <KPICard
          title="Total Users"
          value={data.totalUsers}
          color="purple"
          icon="👥"
          description="Registered platform users"
        />

        <KPICard
          title="Total Projects"
          value={data.totalProjects}
          color="cyan"
          icon="📁"
          description="Projects across organizations"
        />

        <KPICard
          title="Active Projects"
          value={data.activeProjects}
          color="green"
          icon="📊"
          description="Projects currently in progress"
        />
      </section>

      <section className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 p-6">
          <h2 className="text-xl font-bold text-slate-900">
            Recent Organizations
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Organizations registered on WorkSphere
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="p-4">Organization ID</th>
                <th className="p-4">Organization Name</th>
                <th className="p-4">Created Date</th>
              </tr>
            </thead>

            <tbody>
              {data.recentOrganizations.map((org) => (
                <tr
                  key={org.id}
                  className="border-t border-slate-100 hover:bg-slate-50"
                >
                  <td className="p-4 text-slate-500">
                    #{org.id}
                  </td>
                  <td className="p-4 font-semibold text-slate-800">
                    {org.name}
                  </td>
                  <td className="p-4 text-slate-500">
                    {new Date(org.created_at).toLocaleDateString("en-IN")}
                  </td>
                </tr>
              ))}

              {data.recentOrganizations.length === 0 && (
                <tr>
                  <td colSpan={3} className="p-8 text-center text-slate-500">
                    No organizations found.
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



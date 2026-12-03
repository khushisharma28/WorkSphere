import Link from "next/link";

export default function Home() {
  const roles = [
    {
      name: "Platform Administrator",
      path: "/platform-admin",
      description: "Manage organizations and platform users.",
    },
    {
      name: "Organization Owner",
      path: "/organization-owner",
      description: "Manage your organization and teams.",
    },
    {
      name: "Project Manager",
      path: "/project-manager",
      description: "Manage projects and assign tasks.",
    },
    {
      name: "Team Member",
      path: "/team-member",
      description: "View tasks and track work progress.",
    },
    {
      name: "Auditor",
      path: "/auditor",
      description: "Monitor audit logs and compliance.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">

      <header className="flex items-center justify-between bg-slate-900 px-8 py-5 text-white">

        <h1 className="text-2xl font-bold">
          WorkSphere
        </h1>

        <Link
          href="/login"
          className="rounded-lg bg-blue-600 px-6 py-2 font-medium text-white hover:bg-blue-700"
        >
          Sign In
        </Link>

      </header>

      <main className="mx-auto max-w-6xl p-6 md:p-12">

        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold">
            Welcome to WorkSphere
          </h2>

          <p className="mt-4 text-lg text-slate-500">
            Multi-Tenant Project Management and Workflow
            Automation Platform
          </p>

          <p className="mt-3 text-slate-500">
            Select a role to explore the demo dashboards.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {roles.map((role) => (
            <Link
              key={role.path}
              href={role.path}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-500 hover:shadow-lg"
            >
              <h3 className="text-xl font-bold text-blue-600">
                {role.name}
              </h3>

              <p className="mt-3 text-slate-500">
                {role.description}
              </p>

              <div className="mt-6 font-medium text-blue-600">
                Open Dashboard →
              </div>
            </Link>
          ))}
        </div>

        <footer className="mt-12 text-center text-sm text-slate-500">
          WorkSphere | Project Management and Workflow Automation
        </footer>

      </main>
    </div>
  );
}
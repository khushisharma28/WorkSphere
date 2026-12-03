
"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavigationItem = {
  label: string;
  href: string;
};

type DashboardLayoutProps = {
  title: string;
  role: string;
  userName: string;
  navigation: NavigationItem[];
  onLogout: () => void;
  children: ReactNode;
};

export default function DashboardLayout({
  title,
  role,
  userName,
  navigation,
  onLogout,
  children,
}: DashboardLayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-4"
      >
        Skip to main content
      </a>

      {/* Mobile Header */}
      <div className="flex items-center justify-between bg-slate-950 p-4 text-white lg:hidden">
        <span className="text-xl font-bold">
          WorkSphere
        </span>

        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="dashboard-sidebar"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border border-slate-600 px-4 py-2"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside
          id="dashboard-sidebar"
          className={`${
            menuOpen ? "flex" : "hidden"
          } w-full flex-col bg-slate-950 p-6 text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:shrink-0`}
        >
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-blue-400">
              WorkSphere
            </h2>

            <p className="mt-2 text-xs text-slate-400">
              Project Management Platform
            </p>
          </div>

          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">
            Workspace
          </p>

          <nav
            aria-label="Dashboard navigation"
            className="space-y-2"
          >
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={
                  pathname === item.href ? "page" : undefined
                }
                onClick={() => setMenuOpen(false)}
                className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-blue-400 ${
                  pathname === item.href
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto pt-10">
            <div className="mb-4 rounded-xl bg-slate-800 p-4">
              <p className="text-sm font-semibold">
                {userName}
              </p>

              <p className="mt-1 text-xs text-slate-400">
                {role}
              </p>
            </div>

            <button
              type="button"
              onClick={onLogout}
              className="w-full rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-white"
            >
              Sign Out
            </button>
          </div>
        </aside>

        {/* Main Workspace */}
        <div
          className={`${
            menuOpen ? "hidden" : "block"
          } min-w-0 flex-1 lg:block`}
        >
          <header className="border-b border-slate-200 bg-white px-4 py-5 shadow-sm sm:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4">

              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  {title}
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                  Welcome back, {userName}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700">
                  {role}
                </div>

                <div
                  aria-hidden="true"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 font-bold text-white"
                >
                  {userName.charAt(0).toUpperCase()}
                </div>
              </div>

            </div>
          </header>

          <main
            id="main-content"
            className="p-4 sm:p-6 lg:p-8"
          >
            {children}
          </main>

          <footer className="px-6 py-5 text-center text-xs text-slate-500">
            WorkSphere | Project Management & Workflow Automation
          </footer>
        </div>

      </div>
    </div>
  );
}

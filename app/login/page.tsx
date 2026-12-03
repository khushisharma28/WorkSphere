"use client";
import { API_BASE_URL } from "../../lib/api";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import FormInput from "../../components/FormInput";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Login failed");
        return;
      }

      const membership = data.user.memberships?.[0];

      if (!membership) {
        setMessage("No organization assigned");
        return;
      }

      const routes: Record<string, string> = {
        platform_admin: "/platform-admin",
        organization_owner: "/organization-owner",
        project_manager: "/project-manager",
        team_member: "/team-member",
        auditor: "/auditor",
      };

      const route = routes[membership.role];

      if (!route) {
        setMessage("Invalid user role");
        return;
      }

      sessionStorage.setItem("token", data.token);
      sessionStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      sessionStorage.setItem(
        "organization_id",
        String(membership.organization_id)
      );

      router.push(route);

    } catch {
      setMessage("Unable to connect to backend server");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-6">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

        <h1 className="text-3xl font-bold text-center text-blue-600">
          WorkSphere
        </h1>

        <p className="mt-2 text-center text-slate-500">
          Sign in to your workspace
        </p>

        <form
          onSubmit={handleLogin}
          className="mt-8 space-y-5"
        >

          <FormInput label="Email Address" id="email" name="email" autoComplete="email" type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full border rounded-lg p-3 text-slate-900"
              required />

          <FormInput label="Password" id="password" name="password" autoComplete="current-password" type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full border rounded-lg p-3 text-slate-900"
              required />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg p-3 font-semibold disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

          {message && (
            <p role="alert" className="text-center text-red-600 text-sm">
              {message}
            </p>
          )}

        </form>

        <div className="mt-6 text-center">
          <Link href="/" className="text-blue-600">
            Back to Homepage
          </Link>
        </div>

      </div>
    </div>
  );
}



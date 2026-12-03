
import type { ReactNode } from "react";

type KPICardProps = {
  title: string;
  value: number | string;
  icon?: ReactNode;
  description?: string;
  color?: "blue" | "purple" | "green" | "cyan";
};

const colors = {
  blue: "bg-blue-50 text-blue-600",
  purple: "bg-purple-50 text-purple-600",
  green: "bg-green-50 text-green-600",
  cyan: "bg-cyan-50 text-cyan-600",
};

export default function KPICard({
  title,
  value,
  icon,
  description,
  color = "blue",
}: KPICardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg">

      <div className="flex items-center justify-between gap-4">

        <h2 className="text-sm font-medium text-slate-600">
          {title}
        </h2>

        {icon && (
          <div
            aria-hidden="true"
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl ${colors[color]}`}
          >
            {icon}
          </div>
        )}

      </div>

      <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
        {value}
      </p>

      {description && (
        <p className="mt-2 text-sm text-slate-500">
          {description}
        </p>
      )}

    </article>
  );
}

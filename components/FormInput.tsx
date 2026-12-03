import type { InputHTMLAttributes } from "react";

interface FormInputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
}

export default function FormInput({
  label,
  id,
  className = "",
  ...props
}: FormInputProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block mb-2 text-slate-700 font-medium"
      >
        {label}
      </label>

      <input
        {...props}
        id={id}
        className={`w-full border rounded-lg p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
      />
    </div>
  );
}

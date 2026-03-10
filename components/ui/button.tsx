import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  children: ReactNode;
};

const baseClasses =
  "inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-blue-600 text-white hover:bg-blue-700",
  secondary:
    "bg-slate-700 text-white hover:bg-slate-800 focus:ring-slate-500 focus:ring-offset-slate-50",
  ghost:
    "bg-transparent text-slate-700 hover:bg-slate-100 focus:ring-slate-500 focus:ring-offset-slate-50",
};

export function Button({ variant = "primary", children, className = "", ...props }: ButtonProps) {
  const variantClasses = variants[variant];

  return (
    <button
      className={`${baseClasses} ${variantClasses} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}


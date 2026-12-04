import type { ButtonHTMLAttributes } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "danger" | "ghost";
}

const colors = {
  primary: { background: "#2563eb", color: "#ffffff", border: "1px solid #2563eb" },
  danger: { background: "#dc2626", color: "#ffffff", border: "1px solid #dc2626" },
  ghost: { background: "transparent", color: "#374151", border: "1px solid #d1d5db" },
} as const;

export function Button({ variant = "primary", style, ...rest }: ButtonProps) {
  return (
    <button
      type="button"
      style={{
        ...colors[variant],
        padding: "6px 12px",
        borderRadius: 6,
        fontSize: 14,
        cursor: "pointer",
        ...style,
      }}
      {...rest}
    />
  );
}

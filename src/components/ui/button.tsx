import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default";
  size?: "default";
};

export function Button({
  className = "",
  size = "default",
  variant = "default",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`min-h-12 rounded-lg border-[3px] border-ink bg-bone px-7 py-2 text-lg font-bold text-ink shadow-[4px_4px_0_var(--ink)] transition-transform duration-100 active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-bone ${className}`}
      data-size={size}
      data-variant={variant}
      type="button"
      {...props}
    />
  );
}

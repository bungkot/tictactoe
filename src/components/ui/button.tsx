import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline";
  size?: "default";
};

export function Button({
  className = "",
  size = "default",
  variant = "default",
  ...props
}: ButtonProps) {
  const variantClasses =
    variant === "outline"
      ? "border-o bg-transparent text-o hover:bg-o hover:text-teal"
      : "border-x bg-bone text-ink hover:bg-x hover:text-teal";

  return (
    <button
      className={`neon-button min-h-12 rounded-lg border-[3px] px-7 py-2 text-lg font-bold shadow-[4px_4px_0_var(--ink)] transition-colors duration-100 active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-x ${variantClasses} ${className}`}
      data-size={size}
      data-variant={variant}
      type="button"
      {...props}
    />
  );
}

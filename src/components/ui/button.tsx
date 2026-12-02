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
      ? "border-bone bg-transparent text-bone hover:bg-bone hover:text-ink"
      : "border-ink bg-bone text-ink";

  return (
    <button
      className={`min-h-12 rounded-lg border-[3px] px-7 py-2 text-lg font-bold shadow-[4px_4px_0_var(--ink)] transition-colors duration-100 active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-bone ${variantClasses} ${className}`}
      data-size={size}
      data-variant={variant}
      type="button"
      {...props}
    />
  );
}

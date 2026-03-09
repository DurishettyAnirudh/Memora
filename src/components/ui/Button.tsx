import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "default" | "compact" | "icon";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-accent text-bg-base hover:opacity-90",
  secondary:
    "border border-border-default text-text-primary hover:bg-bg-hover",
  ghost:
    "text-text-secondary hover:text-text-primary hover:bg-bg-hover",
  danger:
    "text-status-conflict border border-status-conflict/30 hover:bg-status-conflict/10",
};

const sizeStyles: Record<Size, string> = {
  default: "h-9 px-4 text-sm",
  compact: "h-7 px-3 text-xs",
  icon: "h-9 w-9 p-0 flex items-center justify-center",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "default", disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-[6px] font-sans font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-40",
          variantStyles[variant],
          sizeStyles[size],
          className,
        )}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, type ButtonProps };

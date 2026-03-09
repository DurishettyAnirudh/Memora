import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <div className="w-full">
        <input
          ref={ref}
          className={cn(
            "flex h-9 w-full rounded-[6px] border bg-transparent px-3 text-sm font-sans text-text-primary placeholder:text-text-tertiary transition-colors focus:outline-none focus:ring-1",
            error
              ? "border-status-conflict focus:ring-status-conflict"
              : "border-border-subtle focus:border-border-default focus:ring-border-default",
            className,
          )}
          {...props}
        />
        {error && (
          <p className="mt-1 text-xs text-status-conflict">{error}</p>
        )}
      </div>
    );
  },
);
Input.displayName = "Input";

export { Input, type InputProps };

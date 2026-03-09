import { cn } from "@/lib/cn";

interface TagProps {
  label: string;
  color: string;
  className?: string;
}

export function Tag({ label, color, className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded px-2 py-0.5 text-[11px] font-sans font-medium",
        className,
      )}
      style={{
        backgroundColor: `${color}26`, // 15% opacity
        color,
      }}
    >
      {label}
    </span>
  );
}

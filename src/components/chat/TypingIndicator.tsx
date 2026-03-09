"use client";

export function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="flex gap-1.5 rounded-[6px] bg-bg-surface border border-border-subtle px-4 py-3">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="block h-1.5 w-1.5 rounded-full bg-text-secondary animate-pulse"
            style={{ animationDelay: `${i * 200}ms`, animationDuration: "600ms" }}
          />
        ))}
      </div>
    </div>
  );
}

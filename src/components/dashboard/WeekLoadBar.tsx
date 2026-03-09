"use client";

interface WeekLoadBarProps {
  data: Array<{ day: string; hours: number }>;
}

const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function WeekLoadBar({ data }: WeekLoadBarProps) {
  const maxHours = Math.max(...data.map((d) => d.hours), 1);
  const todayIndex = (new Date().getDay() + 6) % 7; // 0=Mon

  return (
    <div className="flex items-end gap-2 h-20">
      {DAY_LABELS.map((label, i) => {
        const dayData = data[i];
        const height = dayData ? (dayData.hours / maxHours) * 100 : 0;
        const isToday = i === todayIndex;

        return (
          <div key={label} className="flex flex-1 flex-col items-center gap-1">
            <div className="relative w-full flex justify-center" style={{ height: 60 }}>
              <div
                className="w-full max-w-5 rounded-t transition-all duration-300"
                style={{
                  height: `${Math.max(height, 4)}%`,
                  backgroundColor: isToday ? "var(--accent)" : "var(--border-default)",
                  position: "absolute",
                  bottom: 0,
                }}
              />
            </div>
            <span
              className="text-[10px] font-mono"
              style={{ color: isToday ? "var(--text-primary)" : "var(--text-tertiary)" }}
            >
              {label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

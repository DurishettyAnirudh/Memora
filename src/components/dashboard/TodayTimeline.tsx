"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import { cn } from "@/lib/cn";

interface TimelineTask {
  id: number;
  title: string;
  scheduled_start?: string;
  scheduled_end?: string;
  domain_color?: string;
  status: string;
  priority: string;
}

interface TodayTimelineProps {
  tasks: TimelineTask[];
}

const START_HOUR = 0;
const END_HOUR = 24;

export function TodayTimeline({ tasks }: TodayTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerHeight, setContainerHeight] = useState(0);

  useEffect(() => {
    const el = containerRef.current?.parentElement;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setContainerHeight(entry.contentRect.height));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const totalHours = END_HOUR - START_HOUR;
  const hourHeight = containerHeight > 0 ? containerHeight / totalHours : 28;

  const hours = useMemo(
    () => Array.from({ length: totalHours + 1 }, (_, i) => START_HOUR + i),
    [],
  );

  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const currentOffset = (currentMinutes - START_HOUR * 60) * (hourHeight / 60);

  const scheduledTasks = useMemo(
    () =>
      tasks.filter((t) => t.scheduled_start && t.scheduled_end).map((t) => {
        const start = new Date(t.scheduled_start!);
        const end = new Date(t.scheduled_end!);
        const startMin = start.getHours() * 60 + start.getMinutes();
        const endMin = end.getHours() * 60 + end.getMinutes();
        const top = (startMin - START_HOUR * 60) * (hourHeight / 60);
        const height = (endMin - startMin) * (hourHeight / 60);
        return { ...t, top, height, startStr: start.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) };
      }),
    [tasks, hourHeight],
  );

  return (
    <div ref={containerRef} className="relative h-full">
      {/* Hour grid lines */}
      {hours.map((hour) => (
        <div
          key={hour}
          className="absolute left-0 right-0 border-t border-border-subtle"
          style={{ top: (hour - START_HOUR) * hourHeight }}
        >
          <span className="absolute -left-0 -top-2.5 text-[10px] font-mono text-text-tertiary w-10 text-right pr-3">
            {hour === 0 ? "12am" : hour <= 12 ? `${hour}${hour === 12 ? "pm" : "am"}` : `${hour - 12}pm`}
          </span>
        </div>
      ))}

      {/* Current time indicator */}
      {currentOffset >= 0 && currentOffset <= totalHours * hourHeight && (
        <div className="absolute left-10 right-0 z-20" style={{ top: currentOffset }}>
          <div className="relative">
            <div className="absolute -left-1.5 -top-1.5 h-3 w-3 rounded-full bg-accent" />
            <div className="h-px bg-accent" />
          </div>
        </div>
      )}

      {/* Task blocks */}
      <div className="absolute left-12 right-0">
        {scheduledTasks.map((task) => (
          <div
            key={task.id}
            className={cn(
              "absolute left-0 right-4 rounded-[6px] border border-border-subtle bg-bg-surface px-3 py-1.5 overflow-hidden cursor-pointer transition-colors hover:bg-bg-hover",
              task.status === "completed" && "opacity-30 line-through",
            )}
            style={{
              top: task.top,
              height: Math.max(task.height, 24),
              borderLeftWidth: 4,
              borderLeftColor: task.domain_color || "var(--border-default)",
            }}
          >
            <p className="text-[13px] font-sans text-text-primary truncate">
              {task.title}
            </p>
            {task.height > 30 && (
              <p className="text-[11px] text-text-secondary">{task.startStr}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

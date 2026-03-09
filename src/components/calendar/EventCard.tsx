"use client";

import { useMemo } from "react";
import { GripVertical, AlertTriangle } from "lucide-react";
import { Tag } from "@/components/ui/Tag";

interface EventCardProps {
  title: string;
  startTime: string;
  endTime?: string;
  domain?: string;
  domainColor?: string;
  priority?: "low" | "medium" | "high" | "urgent";
  hasConflict?: boolean;
  isDraggable?: boolean;
}

const PRIORITY_DOT: Record<string, string> = {
  low: "bg-text-tertiary",
  medium: "bg-status-info",
  high: "bg-status-warning",
  urgent: "bg-status-conflict",
};

export default function EventCard({
  title,
  startTime,
  endTime,
  domain,
  domainColor,
  priority,
  hasConflict,
  isDraggable,
}: EventCardProps) {
  const timeLabel = useMemo(() => {
    const s = new Date(startTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    if (!endTime) return s;
    const e = new Date(endTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    return `${s} – ${e}`;
  }, [startTime, endTime]);

  return (
    <div
      className="group flex items-start gap-2 rounded-[6px] bg-bg-surface border border-border-subtle p-2 hover:bg-bg-hover transition-colors"
      style={{ borderLeftColor: domainColor || "var(--border-default)", borderLeftWidth: 3 }}
    >
      {isDraggable && (
        <GripVertical size={14} className="text-text-tertiary opacity-0 group-hover:opacity-100 mt-0.5 cursor-grab" />
      )}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          {priority && <span className={`w-1.5 h-1.5 rounded-full ${PRIORITY_DOT[priority]}`} />}
          <span className="text-sm text-text-primary truncate">{title}</span>
          {hasConflict && <AlertTriangle size={12} className="text-status-conflict shrink-0" />}
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs font-mono text-text-tertiary">{timeLabel}</span>
          {domain && <Tag color={domainColor || "#666"} label={domain} />}
        </div>
      </div>
    </div>
  );
}

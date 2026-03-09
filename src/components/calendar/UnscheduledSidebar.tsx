"use client";

import { useEffect } from "react";
import { GripVertical, Clock } from "lucide-react";
import { useTaskStore } from "@/stores/useTaskStore";
import { Tag } from "@/components/ui/Tag";

export default function UnscheduledSidebar() {
  const { tasks, fetchTasks } = useTaskStore();

  useEffect(() => {
    fetchTasks({ status: "pending" });
  }, [fetchTasks]);

  const unscheduled = tasks.filter((t) => !t.scheduled_start);

  if (unscheduled.length === 0) return null;

  return (
    <div className="w-56 border-l border-border-subtle bg-bg-base p-3 overflow-y-auto">
      <h3 className="text-xs font-mono text-text-tertiary uppercase tracking-wider mb-3">
        Unscheduled ({unscheduled.length})
      </h3>
      <div className="space-y-2">
        {unscheduled.map((task) => (
          <div
            key={task.id}
            draggable
            onDragStart={(e) => {
              e.dataTransfer.setData("text/plain", JSON.stringify({ taskId: task.id, title: task.title }));
              e.dataTransfer.effectAllowed = "move";
            }}
            className="group flex items-start gap-1.5 rounded-[6px] bg-bg-surface border border-border-subtle p-2 cursor-grab active:cursor-grabbing hover:bg-bg-hover transition-colors"
          >
            <GripVertical
              size={12}
              className="text-text-tertiary opacity-0 group-hover:opacity-100 mt-0.5 shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-text-primary truncate">{task.title}</p>
              <div className="flex items-center gap-1 mt-0.5">
                {task.duration_minutes && (
                  <span className="flex items-center gap-0.5 text-[10px] text-text-tertiary">
                    <Clock size={10} /> {task.duration_minutes}m
                  </span>
                )}
                {task.domain_id && (
                  <Tag color="#666" label={`Domain ${task.domain_id}`} />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

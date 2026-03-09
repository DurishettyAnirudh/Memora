"use client";

import type { LiveContext } from "@/stores/useChatStore";
import { Card, CardTitle, CardContent } from "@/components/ui/Card";

interface LiveContextPanelProps {
  context: LiveContext | null;
}

export function LiveContextPanel({ context }: LiveContextPanelProps) {
  if (!context || context.type === "idle") {
    return (
      <div className="p-4">
        <p className="text-xs font-mono text-text-tertiary uppercase tracking-wider mb-3">
          Context
        </p>
        <p className="text-sm text-text-secondary">
          Contextual information will appear here during conversations.
        </p>
      </div>
    );
  }

  if (context.type === "task_preview") {
    const task = context.data as Record<string, unknown>;
    return (
      <div className="p-4">
        <p className="text-xs font-mono text-text-tertiary uppercase tracking-wider mb-3">
          Task Preview
        </p>
        <Card>
          <CardTitle>{String(task.title ?? "New Task")}</CardTitle>
          <CardContent>
            {task.scheduled_start ? (
              <p className="text-xs text-text-secondary">
                {new Date(String(task.scheduled_start)).toLocaleString()}
              </p>
            ) : null}
            {task.domain_name ? (
              <p className="text-xs text-text-tertiary mt-1">
                {String(task.domain_name)}
              </p>
            ) : null}
          </CardContent>
        </Card>
      </div>
    );
  }

  if (context.type === "conflict") {
    return (
      <div className="p-4">
        <p className="text-xs font-mono text-status-conflict uppercase tracking-wider mb-3">
          Conflict Detected
        </p>
        <Card>
          <CardContent>
            <p className="text-sm text-text-primary">
              {String(context.data.description ?? "Scheduling conflict found")}
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (context.type === "memory_recalled") {
    return (
      <div className="p-4">
        <p className="text-xs font-mono text-text-tertiary uppercase tracking-wider mb-3">
          Memory Recalled
        </p>
        <Card>
          <CardContent>
            <p className="text-sm text-text-primary">
              {String(context.data.fact ?? "")}
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return null;
}

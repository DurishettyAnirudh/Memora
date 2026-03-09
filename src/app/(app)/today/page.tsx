"use client";

import { useEffect, useState } from "react";
import { dashboardApi } from "@/lib/api-client/dashboard";
import { useChatStore } from "@/stores/useChatStore";
import { Card, CardTitle, CardContent } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { TodayTimeline } from "@/components/dashboard/TodayTimeline";
import { CompletionRing } from "@/components/dashboard/CompletionRing";
import { WeekLoadBar } from "@/components/dashboard/WeekLoadBar";

interface Briefing {
  date: string;
  tasks: Array<{
    id: number;
    title: string;
    scheduled_start?: string;
    scheduled_end?: string;
    domain_id?: number;
    status: string;
    priority: string;
  }>;
  total_tasks: number;
  completed_tasks: number;
  completion_percentage: number;
  upcoming: Array<{ id: number; title: string; scheduled_start: string }>;
  inbox_count: number;
  week_load: Array<{ date: string; task_count: number; total_hours: number }>;
}

export default function TodayPage() {
  const [briefing, setBriefing] = useState<Briefing | null>(null);
  const [quickInput, setQuickInput] = useState("");
  const sendMessage = useChatStore((s) => s.sendMessage);

  useEffect(() => {
    dashboardApi.getBriefing().then((res) => {
      const d = res.data ?? {};
      setBriefing({
        date: d.date ?? "",
        tasks: d.tasks ?? [],
        total_tasks: d.total_tasks ?? 0,
        completed_tasks: d.completed_tasks ?? 0,
        completion_percentage: d.completion_percentage ?? 0,
        upcoming: d.upcoming ?? [],
        inbox_count: d.inbox_count ?? 0,
        week_load: d.week_load ?? [],
      });
    }).catch(() => {});
  }, []);

  const handleQuickCapture = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickInput.trim()) return;
    await sendMessage(quickInput.trim());
    setQuickInput("");
    // Refresh briefing after action
    dashboardApi.getBriefing().then((res) => {
      const d = res.data ?? {};
      setBriefing({
        date: d.date ?? "",
        tasks: d.tasks ?? [],
        total_tasks: d.total_tasks ?? 0,
        completed_tasks: d.completed_tasks ?? 0,
        completion_percentage: d.completion_percentage ?? 0,
        upcoming: d.upcoming ?? [],
        inbox_count: d.inbox_count ?? 0,
        week_load: d.week_load ?? [],
      });
    }).catch(() => {});
  };

  const now = new Date();
  const dayName = now.toLocaleDateString("en-US", { weekday: "long" });
  const dateStr = now.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
  });

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px] h-[calc(100vh-6rem)]">
      {/* Left column — Timeline */}
      <div className="min-h-0 overflow-y-auto">
        <TodayTimeline tasks={briefing?.tasks ?? []} />
      </div>

      {/* Right column — Status panel */}
      <div className="flex flex-col gap-4 min-h-0 overflow-y-auto">
        {/* Greeting */}
        <div>
          <h1 className="font-mono text-[22px] font-medium text-text-primary">
            {dayName}
          </h1>
          <p className="text-sm text-text-secondary">{dateStr}</p>
          {briefing && (
            <p className="mt-1 text-sm text-text-tertiary">
              {briefing.tasks.filter((t) => t.status === "pending").length} tasks remaining
            </p>
          )}
        </div>

        {/* Upcoming */}
        <Card>
          <CardTitle>Upcoming</CardTitle>
          <CardContent>
            {briefing?.upcoming && briefing.upcoming.length > 0 ? (
              <ul className="space-y-2">
                {briefing.upcoming.map((t) => (
                  <li key={t.id} className="flex items-center justify-between text-xs">
                    <span className="text-text-primary">{t.title}</span>
                    <span className="text-text-tertiary">
                      {new Date(t.scheduled_start).toLocaleTimeString("en-US", {
                        hour: "numeric",
                        minute: "2-digit",
                      })}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-text-tertiary">No upcoming events</p>
            )}
          </CardContent>
        </Card>

        {/* Week load */}
        <Card>
          <CardTitle>This Week</CardTitle>
          <CardContent>
            <WeekLoadBar data={(briefing?.week_load ?? []).map((w) => ({
              day: w.date,
              hours: w.total_hours,
            }))} />
          </CardContent>
        </Card>

        {/* Completion ring */}
        <Card>
          <CardTitle>Today&apos;s Progress</CardTitle>
          <CardContent>
            <div className="flex justify-center py-2">
              <CompletionRing percentage={briefing?.completion_percentage ?? 0} />
            </div>
          </CardContent>
        </Card>

        {/* Inbox badge */}
        {briefing && briefing.inbox_count > 0 && (
          <Card hoverable>
            <CardContent>
              <span className="inline-flex items-center gap-2 text-sm text-text-secondary">
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-[10px] font-medium text-bg-base">
                  {briefing.inbox_count}
                </span>
                unscheduled items in inbox
              </span>
            </CardContent>
          </Card>
        )}

        {/* Quick capture */}
        <form onSubmit={handleQuickCapture}>
          <Input
            placeholder="Quick capture — type anything..."
            value={quickInput}
            onChange={(e) => setQuickInput(e.target.value)}
          />
        </form>
      </div>
    </div>
  );
}

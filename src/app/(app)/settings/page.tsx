"use client";

import { useEffect, useState } from "react";
import { useSettingsStore, type UserSettings } from "@/stores/useSettingsStore";
import { useTheme } from "next-themes";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Toggle } from "@/components/ui/Toggle";
import { toast } from "sonner";

function NumberField({
  label,
  value,
  onChange,
  min,
  max,
  suffix,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  suffix?: string;
}) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-sm text-text-secondary">{label}</span>
      <div className="flex items-center gap-2">
        <Input
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          min={min}
          max={max}
          className="w-20 text-right"
        />
        {suffix && <span className="text-xs text-text-tertiary">{suffix}</span>}
      </div>
    </div>
  );
}

function ToggleField({
  label,
  description,
  value,
  onChange,
}: {
  label: string;
  description?: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between py-2">
      <div>
        <span className="text-sm text-text-secondary">{label}</span>
        {description && (
          <p className="text-xs text-text-tertiary mt-0.5">{description}</p>
        )}
      </div>
      <Toggle checked={value} onChange={onChange} />
    </div>
  );
}

const WORK_DAYS = [
  { key: "Mon", label: "M" },
  { key: "Tue", label: "T" },
  { key: "Wed", label: "W" },
  { key: "Thu", label: "T" },
  { key: "Fri", label: "F" },
  { key: "Sat", label: "S" },
  { key: "Sun", label: "S" },
];

export default function SettingsPage() {
  const { settings, loading, fetchSettings, updateSettings } = useSettingsStore();
  const { setTheme } = useTheme();
  const [draft, setDraft] = useState<UserSettings | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  useEffect(() => {
    if (settings && !draft) setDraft({ ...settings });
  }, [settings, draft]);

  if (loading || !draft)
    return <p className="text-sm text-text-tertiary">Loading settings...</p>;

  const set = <K extends keyof UserSettings>(key: K, value: UserSettings[K]) => {
    setDraft((prev) => (prev ? { ...prev, [key]: value } : prev));
  };

  const workDaySet = new Set(draft.work_days.split(",").filter(Boolean));

  const toggleWorkDay = (day: string) => {
    const next = new Set(workDaySet);
    if (next.has(day)) next.delete(day);
    else next.add(day);
    set("work_days", Array.from(next).join(","));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateSettings(draft);
      if (draft.theme !== settings?.theme) setTheme(draft.theme);
      toast.success("Settings saved");
    } catch {
      toast.error("Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  const isDirty = JSON.stringify(draft) !== JSON.stringify(settings);

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      <div className="flex items-center justify-between">
        <h1 className="font-mono text-lg font-medium text-text-primary">Settings</h1>
        <Button onClick={handleSave} disabled={!isDirty || saving}>
          {saving ? "Saving..." : "Save Changes"}
        </Button>
      </div>

      {/* Schedule */}
      <Card>
        <CardHeader>
          <CardTitle>Schedule</CardTitle>
        </CardHeader>
        <CardContent>
          <NumberField
            label="Work Start"
            value={draft.work_start_hour}
            onChange={(v) => set("work_start_hour", v)}
            min={0}
            max={23}
            suffix="h"
          />
          <NumberField
            label="Work End"
            value={draft.work_end_hour}
            onChange={(v) => set("work_end_hour", v)}
            min={0}
            max={23}
            suffix="h"
          />
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-text-secondary">Work Days</span>
            <div className="flex gap-1">
              {WORK_DAYS.map((d) => (
                <button
                  key={d.key}
                  onClick={() => toggleWorkDay(d.key)}
                  className={`w-7 h-7 rounded-full text-xs font-mono transition-colors ${
                    workDaySet.has(d.key)
                      ? "bg-accent text-bg-base"
                      : "bg-bg-surface text-text-tertiary border border-border-subtle"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
          <ToggleField
            label="Weekend Mode"
            description="Reduce nudges and auto-scheduling on weekends"
            value={draft.weekend_mode}
            onChange={(v) => set("weekend_mode", v)}
          />
        </CardContent>
      </Card>

      {/* Task Defaults */}
      <Card>
        <CardHeader>
          <CardTitle>Task Defaults</CardTitle>
        </CardHeader>
        <CardContent>
          <NumberField
            label="Default Duration"
            value={draft.default_duration_minutes}
            onChange={(v) => set("default_duration_minutes", v)}
            min={5}
            max={480}
            suffix="min"
          />
          <NumberField
            label="Buffer Between Tasks"
            value={draft.buffer_minutes}
            onChange={(v) => set("buffer_minutes", v)}
            min={0}
            max={60}
            suffix="min"
          />
          <NumberField
            label="Daily Task Limit"
            value={draft.daily_task_limit_hours}
            onChange={(v) => set("daily_task_limit_hours", v)}
            min={1}
            max={16}
            suffix="hrs"
          />
          <NumberField
            label="Reminder Lead Time"
            value={draft.default_reminder_lead_minutes}
            onChange={(v) => set("default_reminder_lead_minutes", v)}
            min={0}
            max={120}
            suffix="min"
          />
        </CardContent>
      </Card>

      {/* Appearance & AI */}
      <Card>
        <CardHeader>
          <CardTitle>Appearance & AI</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-text-secondary">Theme</span>
            <div className="flex gap-1">
              {["dark", "light", "system"].map((t) => (
                <button
                  key={t}
                  onClick={() => set("theme", t)}
                  className={`px-3 py-1 rounded-[6px] text-xs font-mono capitalize transition-colors ${
                    draft.theme === t
                      ? "bg-accent text-bg-base"
                      : "bg-bg-surface text-text-tertiary border border-border-subtle"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-text-secondary">AI Model</span>
            <Input
              value={draft.selected_model}
              onChange={(e) => set("selected_model", e.target.value)}
              className="w-48 text-right"
            />
          </div>
        </CardContent>
      </Card>

      {/* Backup */}
      <Card>
        <CardHeader>
          <CardTitle>Backup</CardTitle>
        </CardHeader>
        <CardContent>
          <ToggleField
            label="Auto Backup"
            description="Periodically export database to file"
            value={draft.auto_backup_enabled}
            onChange={(v) => set("auto_backup_enabled", v)}
          />
          {draft.auto_backup_enabled && (
            <>
              <NumberField
                label="Backup Interval"
                value={draft.auto_backup_interval_days}
                onChange={(v) => set("auto_backup_interval_days", v)}
                min={1}
                max={30}
                suffix="days"
              />
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-text-secondary">Backup Path</span>
                <Input
                  value={draft.auto_backup_path || ""}
                  onChange={(e) => set("auto_backup_path", e.target.value || undefined)}
                  placeholder="./backups"
                  className="w-48 text-right"
                />
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-3 py-2">
            <p className="text-xs text-text-tertiary leading-relaxed">
              Get task reminders on <strong>Telegram</strong>. Create a bot via{" "}
              <span className="font-mono">@BotFather</span>, then message your bot and paste your
              Chat ID below.
            </p>
            <ol className="text-xs text-text-tertiary space-y-1 list-decimal list-inside">
              <li>
                Open Telegram → search <span className="font-mono">@BotFather</span> → send{" "}
                <span className="font-mono">/newbot</span>
              </li>
              <li>Copy the bot token → paste it in the notification service <span className="font-mono">.env</span></li>
              <li>Send any message to your new bot</li>
              <li>Enter your Chat ID below (find it via <span className="font-mono">@userinfobot</span>)</li>
            </ol>
            <div className="flex items-center justify-between pt-1">
              <span className="text-sm text-text-secondary">Telegram Chat ID</span>
              <Input
                value={draft.telegram_chat_id || ""}
                onChange={(e) => set("telegram_chat_id", e.target.value || undefined)}
                placeholder="e.g. 123456789"
                className="w-48 text-right font-mono"
              />
            </div>
            {draft.telegram_chat_id && (
              <p className="text-xs text-status-success">
                ✓ Reminders will be sent to Telegram when you schedule tasks.
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

import { create } from "zustand";
import api from "@/lib/api";

export interface UserSettings {
  work_start_hour: number;
  work_end_hour: number;
  work_days: string;
  default_duration_minutes: number;
  default_reminder_lead_minutes: number;
  daily_task_limit_hours: number;
  buffer_minutes: number;
  weekend_mode: boolean;
  theme: string;
  selected_model: string;
  nudge_preferences: string;
  auto_backup_enabled: boolean;
  auto_backup_interval_days: number;
  auto_backup_path?: string;
  telegram_chat_id?: string;
}

interface SettingsState {
  settings: UserSettings | null;
  loading: boolean;
  fetchSettings: () => Promise<void>;
  updateSettings: (updates: Partial<UserSettings>) => Promise<void>;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  settings: null,
  loading: false,

  fetchSettings: async () => {
    set({ loading: true });
    try {
      const res = await api.get("/api/settings");
      set({ settings: res.data, loading: false });
    } catch {
      set({ loading: false });
    }
  },

  updateSettings: async (updates) => {
    const res = await api.put("/api/settings", updates);
    set({ settings: res.data });
  },
}));

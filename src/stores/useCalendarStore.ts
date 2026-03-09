import { create } from "zustand";
import { calendarApi } from "@/lib/api-client/calendar";

export interface CalendarEvent {
  id: number;
  task_id: number;
  title: string;
  start: string;
  end: string;
  scheduled_start?: string;
  scheduled_end?: string;
  domain_id?: number;
  domain_color?: string;
  priority: string;
  status: string;
  is_flexible: boolean;
  is_recurring: boolean;
  has_conflict: boolean;
}

interface CalendarState {
  currentView: "timeGridDay" | "timeGridWeek" | "dayGridMonth" | "listWeek";
  domainFilters: number[];
  events: CalendarEvent[];
  loading: boolean;
  setView: (view: CalendarState["currentView"]) => void;
  toggleDomainFilter: (domainId: number) => void;
  fetchEvents: (start: string, end: string) => Promise<void>;
}

export const useCalendarStore = create<CalendarState>((set, get) => ({
  currentView: "timeGridWeek",
  domainFilters: [],
  events: [],
  loading: false,

  setView: (view) => set({ currentView: view }),

  toggleDomainFilter: (domainId) =>
    set((s) => ({
      domainFilters: s.domainFilters.includes(domainId)
        ? s.domainFilters.filter((id) => id !== domainId)
        : [...s.domainFilters, domainId],
    })),

  fetchEvents: async (start, end) => {
    set({ loading: true });
    try {
      const domains = get().domainFilters.length > 0 ? get().domainFilters : undefined;
      const res = await calendarApi.getEvents(start, end, domains);
      // Map backend fields to FullCalendar-friendly shape
      const events = (res.data || []).map((e: Record<string, unknown>) => ({
        ...e,
        id: e.task_id as number,
        start: (e.scheduled_start as string) || "",
        end: (e.scheduled_end as string) || "",
        has_conflict: false,
      }));
      set({ events, loading: false });
    } catch {
      set({ loading: false });
    }
  },
}));

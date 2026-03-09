import api from "@/lib/api";

export const calendarApi = {
  getEvents: (start: string, end: string, domains?: number[]) =>
    api.get("/api/calendar", {
      params: { start, end, domains: domains?.join(",") || undefined },
    }),
  getAvailability: (date: string, durationMinutes: number) =>
    api.get("/api/calendar/availability", {
      params: { date, duration_minutes: durationMinutes },
    }),
  getWeekLoad: (start: string) =>
    api.get("/api/calendar/week-load", { params: { week_start: start } }),
};

import api from "@/lib/api";

export const dashboardApi = {
  getBriefing: () => api.get("/api/dashboard"),
  getMetrics: (period?: "week" | "month") =>
    api.get("/api/dashboard/metrics", { params: { period } }),
};

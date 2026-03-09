import api from "@/lib/api";
import type { Task, TaskFilters } from "@/stores/useTaskStore";

export const tasksApi = {
  list: (filters?: TaskFilters) =>
    api.get<Task[]>("/api/tasks", { params: filters }),
  get: (id: number) => api.get<Task>(`/api/tasks/${id}`),
  create: (data: Partial<Task>) => api.post<Task>("/api/tasks", data),
  update: (id: number, data: Partial<Task>) =>
    api.put<Task>(`/api/tasks/${id}`, data),
  delete: (id: number) => api.delete(`/api/tasks/${id}`),
  complete: (id: number) => api.post<Task>(`/api/tasks/${id}/complete`),
  inbox: () => api.get<Task[]>("/api/tasks/inbox"),
  bulk: (op: { task_ids: number[]; operation: string }) =>
    api.post("/api/tasks/bulk", op),
};

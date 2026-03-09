import api from "@/lib/api";
import type { Project, ProjectDetail } from "@/stores/useProjectStore";

export const projectsApi = {
  list: () => api.get<Project[]>("/api/projects"),
  get: (id: number) => api.get<ProjectDetail>(`/api/projects/${id}`),
  create: (data: Partial<Project>) => api.post<Project>("/api/projects", data),
  update: (id: number, data: Partial<Project>) =>
    api.put<Project>(`/api/projects/${id}`, data),
  delete: (id: number) => api.delete(`/api/projects/${id}`),
  getProgress: (id: number) =>
    api.get(`/api/projects/${id}/progress`),
  getRisk: (id: number) => api.get(`/api/projects/${id}/risk`),
};

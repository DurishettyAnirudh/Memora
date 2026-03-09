import { create } from "zustand";
import { projectsApi } from "@/lib/api-client/projects";

export interface Project {
  id: number;
  name: string;
  description?: string;
  deadline?: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface ProjectDetail extends Project {
  tasks: { status: string; title: string; id: number }[];
  milestones: { id: number; name: string; is_completed: boolean; target_date?: string }[];
  progress: number;
  is_at_risk: boolean;
}

interface ProjectState {
  projects: Project[];
  selectedProject: ProjectDetail | null;
  loading: boolean;
  fetchProjects: () => Promise<void>;
  fetchProject: (id: number) => Promise<void>;
  createProject: (data: Partial<Project>) => Promise<void>;
  updateProject: (id: number, data: Partial<Project>) => Promise<void>;
  deleteProject: (id: number) => Promise<void>;
}

export const useProjectStore = create<ProjectState>((set) => ({
  projects: [],
  selectedProject: null,
  loading: false,

  fetchProjects: async () => {
    set({ loading: true });
    try {
      const res = await projectsApi.list();
      set({ projects: res.data, loading: false });
    } catch {
      set({ loading: false });
    }
  },

  fetchProject: async (id) => {
    set({ loading: true });
    try {
      const res = await projectsApi.get(id);
      set({ selectedProject: res.data, loading: false });
    } catch {
      set({ loading: false });
    }
  },

  createProject: async (data) => {
    const res = await projectsApi.create(data);
    set((s) => ({ projects: [...s.projects, res.data] }));
  },

  updateProject: async (id, data) => {
    const res = await projectsApi.update(id, data);
    set((s) => ({
      projects: s.projects.map((p) => (p.id === id ? res.data : p)),
    }));
  },

  deleteProject: async (id) => {
    await projectsApi.delete(id);
    set((s) => ({ projects: s.projects.filter((p) => p.id !== id) }));
  },
}));

import { create } from "zustand";
import { tasksApi } from "@/lib/api-client/tasks";

export interface Task {
  id: number;
  title: string;
  description?: string;
  domain_id?: number;
  priority: string;
  status: string;
  scheduled_start?: string;
  scheduled_end?: string;
  duration_minutes?: number;
  is_flexible: boolean;
  is_recurring: boolean;
  recurrence_rule?: string;
  project_id?: number;
  completed_at?: string;
  created_at: string;
  updated_at: string;
}

export interface TaskFilters {
  domain_id?: number;
  status?: string;
  start?: string;
  end?: string;
  project_id?: number;
  is_flexible?: boolean;
  sort?: string;
  limit?: number;
  offset?: number;
}

interface TaskState {
  tasks: Task[];
  inboxCount: number;
  loading: boolean;
  fetchTasks: (filters?: TaskFilters) => Promise<void>;
  createTask: (data: Partial<Task>) => Promise<Task>;
  updateTask: (id: number, data: Partial<Task>) => Promise<void>;
  completeTask: (id: number) => Promise<void>;
  deleteTask: (id: number) => Promise<void>;
  fetchInboxCount: () => Promise<void>;
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  inboxCount: 0,
  loading: false,

  fetchTasks: async (filters) => {
    set({ loading: true });
    try {
      const res = await tasksApi.list(filters);
      set({ tasks: res.data, loading: false });
    } catch {
      set({ loading: false });
    }
  },

  createTask: async (data) => {
    const res = await tasksApi.create(data);
    set((s) => ({ tasks: [...s.tasks, res.data] }));
    return res.data;
  },

  updateTask: async (id, data) => {
    const res = await tasksApi.update(id, data);
    set((s) => ({
      tasks: s.tasks.map((t) => (t.id === id ? res.data : t)),
    }));
  },

  completeTask: async (id) => {
    const res = await tasksApi.complete(id);
    set((s) => ({
      tasks: s.tasks.map((t) => (t.id === id ? res.data : t)),
    }));
  },

  deleteTask: async (id) => {
    await tasksApi.delete(id);
    set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) }));
  },

  fetchInboxCount: async () => {
    try {
      const res = await tasksApi.inbox();
      set({ inboxCount: res.data.length });
    } catch {
      // ignore
    }
  },
}));

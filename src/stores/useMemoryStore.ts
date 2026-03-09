import { create } from "zustand";
import api from "@/lib/api";

export interface MemoryFact {
  id: string;
  entity: string;
  attribute: string;
  value: string;
  updated_at: string;
}

interface MemoryState {
  memories: MemoryFact[];
  loading: boolean;
  fetchMemories: () => Promise<void>;
  updateMemory: (factId: string, content: string) => Promise<void>;
  deleteMemory: (factId: string) => Promise<void>;
  wipeAll: (confirmation: string) => Promise<void>;
}

export const useMemoryStore = create<MemoryState>((set) => ({
  memories: [],
  loading: false,

  fetchMemories: async () => {
    set({ loading: true });
    try {
      const res = await api.get("/api/memory");
      set({ memories: res.data, loading: false });
    } catch {
      set({ loading: false });
    }
  },

  updateMemory: async (factId, content) => {
    await api.put(`/api/memory/${factId}`, { content });
    set((s) => ({
      memories: s.memories.map((m) =>
        m.id === factId ? { ...m, value: content } : m
      ),
    }));
  },

  deleteMemory: async (factId) => {
    await api.delete(`/api/memory/${factId}`);
    set((s) => ({ memories: s.memories.filter((m) => m.id !== factId) }));
  },

  wipeAll: async (confirmation) => {
    await api.post("/api/memory/wipe", { confirm: confirmation });
    set({ memories: [] });
  },
}));

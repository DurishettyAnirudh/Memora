import { create } from "zustand";
import api from "@/lib/api";

export interface Domain {
  id: number;
  name: string;
  color: string;
  sort_order: number;
  is_archived: boolean;
}

interface DomainState {
  domains: Domain[];
  loading: boolean;
  fetchDomains: () => Promise<void>;
  createDomain: (data: Partial<Domain>) => Promise<void>;
  updateDomain: (id: number, data: Partial<Domain>) => Promise<void>;
  deleteDomain: (id: number) => Promise<void>;
}

export const useDomainStore = create<DomainState>((set) => ({
  domains: [],
  loading: false,

  fetchDomains: async () => {
    set({ loading: true });
    try {
      const res = await api.get("/api/domains");
      set({ domains: res.data, loading: false });
    } catch {
      set({ loading: false });
    }
  },

  createDomain: async (data) => {
    const res = await api.post("/api/domains", data);
    set((s) => ({ domains: [...s.domains, res.data] }));
  },

  updateDomain: async (id, data) => {
    const res = await api.put(`/api/domains/${id}`, data);
    set((s) => ({
      domains: s.domains.map((d) => (d.id === id ? res.data : d)),
    }));
  },

  deleteDomain: async (id) => {
    await api.delete(`/api/domains/${id}`);
    set((s) => ({ domains: s.domains.filter((d) => d.id !== id) }));
  },
}));

import api from "@/lib/api";

export const chatApi = {
  sendMessage: (
    message: string,
    sessionId?: string,
    history?: { role: string; content: string }[]
  ) =>
    api.post("/api/chat", {
      message,
      session_id: sessionId,
      history: history ?? [],
      utc_offset_minutes: -(new Date().getTimezoneOffset()),
    }),
  getHistory: (sessionId?: string, limit?: number) =>
    api.get("/api/chat/history", { params: { session_id: sessionId, limit } }),
  confirmChoice: (sessionId: string, optionId: string) =>
    api.post("/api/chat/confirm", {
      session_id: sessionId,
      option_id: optionId,
    }),
};

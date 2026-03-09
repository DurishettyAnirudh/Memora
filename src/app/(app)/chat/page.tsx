"use client";

import { useEffect, useRef, useState } from "react";
import { Send, Mic } from "lucide-react";
import { cn } from "@/lib/cn";
import { useChatStore, type ChatMessage } from "@/stores/useChatStore";
import { LiveContextPanel } from "@/components/chat/LiveContextPanel";
import { TypingIndicator } from "@/components/chat/TypingIndicator";
import { Button } from "@/components/ui/Button";

export default function ChatPage() {
  const {
    messages,
    isAITyping,
    liveContext,
    requiresConfirmation,
    confirmationOptions,
    sendMessage,
    confirmChoice,
    loadHistory,
  } = useChatStore();

  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isAITyping]);

  const handleSend = async () => {
    if (!input.trim() || isAITyping) return;
    const msg = input.trim();
    setInput("");
    await sendMessage(msg);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex h-[calc(100vh-48px-48px)] gap-0">
      {/* Chat area — 70% */}
      <div className="flex flex-1 flex-col">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {messages.length === 0 && (
            <div className="flex h-full items-center justify-center">
              <p className="text-sm text-text-tertiary font-mono">
                Start a conversation...
              </p>
            </div>
          )}
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
          {isAITyping && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </div>

        {/* Confirmation options */}
        {requiresConfirmation && confirmationOptions.length > 0 && (
          <div className="border-t border-border-subtle px-4 py-3 flex flex-wrap gap-2">
            {confirmationOptions.map((opt) => (
              <Button
                key={opt.id}
                variant="secondary"
                size="compact"
                onClick={() => confirmChoice(opt.id)}
              >
                {opt.label}
              </Button>
            ))}
          </div>
        )}

        {/* Input bar */}
        <div className="border-t border-border-subtle bg-bg-elevated px-4 py-3">
          <div className="flex items-center gap-2">
            <button className="text-text-tertiary hover:text-text-primary transition-colors">
              <Mic size={18} />
            </button>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Tell Memora what you need..."
              disabled={isAITyping}
              rows={1}
              className="flex-1 resize-none bg-transparent text-sm font-sans text-text-primary placeholder:text-text-tertiary focus:outline-none disabled:opacity-50"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isAITyping}
              className="text-text-tertiary hover:text-text-primary transition-colors disabled:opacity-30"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Live context panel — 30% */}
      <div className="hidden w-[340px] border-l border-border-subtle lg:block">
        <LiveContextPanel context={liveContext} />
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";
  return (
    <div className={cn("flex", isUser ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[80%] rounded-[6px] px-4 py-2.5 text-sm",
          isUser
            ? "bg-accent text-bg-base"
            : "bg-bg-surface border border-border-subtle text-text-primary",
        )}
      >
        <p className="whitespace-pre-wrap">{message.content}</p>
        {message.events && message.events.length > 0 && (
          <div className="mt-2 space-y-1">
            {message.events.map((evt, i) => (
              <div
                key={i}
                className="text-xs px-2 py-1 rounded bg-bg-elevated text-text-secondary"
              >
                {evt.message}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

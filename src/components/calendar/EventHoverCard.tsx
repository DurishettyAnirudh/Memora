"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Clock, CheckCircle2, Trash2, Edit3 } from "lucide-react";
import { Tag } from "@/components/ui/Tag";

interface EventHoverCardProps {
  open: boolean;
  x: number;
  y: number;
  title: string;
  startTime: string;
  endTime?: string;
  domain?: string;
  domainColor?: string;
  description?: string;
  onEdit?: () => void;
  onComplete?: () => void;
  onDelete?: () => void;
  onClose: () => void;
}

export default function EventHoverCard({
  open,
  x,
  y,
  title,
  startTime,
  endTime,
  domain,
  domainColor,
  description,
  onEdit,
  onComplete,
  onDelete,
  onClose,
}: EventHoverCardProps) {
  const s = new Date(startTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const e = endTime
    ? new Date(endTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : null;

  return (
    <AnimatePresence>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.12 }}
            className="fixed z-50 w-64 rounded-lg bg-bg-elevated border border-border-default shadow-xl p-3"
            style={{ left: x, top: y }}
          >
            <h3 className="text-sm font-medium text-text-primary truncate">{title}</h3>
            <div className="flex items-center gap-2 mt-1">
              <Clock size={12} className="text-text-tertiary" />
              <span className="text-xs font-mono text-text-tertiary">
                {s}{e ? ` – ${e}` : ""}
              </span>
            </div>
            {domain && (
              <div className="mt-1.5">
                <Tag color={domainColor || "#666"} label={domain} />
              </div>
            )}
            {description && (
              <p className="text-xs text-text-secondary mt-2 line-clamp-3">{description}</p>
            )}
            <div className="flex items-center gap-1 mt-3 pt-2 border-t border-border-subtle">
              {onComplete && (
                <button
                  onClick={onComplete}
                  className="flex items-center gap-1 text-xs text-text-tertiary hover:text-status-success p-1 transition-colors"
                >
                  <CheckCircle2 size={12} /> Done
                </button>
              )}
              {onEdit && (
                <button
                  onClick={onEdit}
                  className="flex items-center gap-1 text-xs text-text-tertiary hover:text-text-primary p-1 transition-colors"
                >
                  <Edit3 size={12} /> Edit
                </button>
              )}
              {onDelete && (
                <button
                  onClick={onDelete}
                  className="flex items-center gap-1 text-xs text-text-tertiary hover:text-status-conflict p-1 transition-colors ml-auto"
                >
                  <Trash2 size={12} />
                </button>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

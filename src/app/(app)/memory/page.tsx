"use client";

import { useEffect, useState } from "react";
import { Trash2, Edit3, AlertTriangle } from "lucide-react";
import { useMemoryStore, type MemoryFact } from "@/stores/useMemoryStore";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";

export default function MemoryPage() {
  const { memories, loading, fetchMemories, updateMemory, deleteMemory, wipeAll } =
    useMemoryStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const [showWipe, setShowWipe] = useState(false);
  const [wipeConfirm, setWipeConfirm] = useState("");

  useEffect(() => {
    fetchMemories();
  }, [fetchMemories]);

  const handleEdit = (fact: MemoryFact) => {
    setEditingId(fact.id);
    setEditValue(fact.value);
  };

  const handleSaveEdit = async () => {
    if (editingId && editValue.trim()) {
      await updateMemory(editingId, editValue.trim());
    }
    setEditingId(null);
    setEditValue("");
  };

  const handleWipe = async () => {
    if (wipeConfirm === "DELETE ALL") {
      await wipeAll("DELETE ALL");
      setShowWipe(false);
      setWipeConfirm("");
    }
  };

  // Group by entity
  const grouped = memories.reduce<Record<string, MemoryFact[]>>((acc, fact) => {
    const key = fact.entity || "General";
    if (!acc[key]) acc[key] = [];
    acc[key].push(fact);
    return acc;
  }, {});

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="font-mono text-lg font-medium text-text-primary">Memory</h1>
        <Button variant="danger" size="compact" onClick={() => setShowWipe(true)}>
          <Trash2 size={14} /> Wipe All
        </Button>
      </div>

      {loading && memories.length === 0 ? (
        <p className="text-sm text-text-tertiary">Loading memories...</p>
      ) : memories.length === 0 ? (
        <p className="text-sm text-text-tertiary">
          No memories stored yet. Memora learns about you through conversation.
        </p>
      ) : (
        <div className="space-y-6">
          {Object.entries(grouped).map(([entity, facts]) => (
            <div key={entity}>
              <h2 className="text-xs font-mono text-text-tertiary uppercase tracking-wider mb-2">
                {entity}
              </h2>
              <div className="space-y-2">
                {facts.map((fact) => (
                  <Card key={fact.id}>
                    <CardContent>
                      {editingId === fact.id ? (
                        <div className="flex gap-2">
                          <Input
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            className="flex-1"
                          />
                          <Button size="compact" onClick={handleSaveEdit}>
                            Save
                          </Button>
                          <Button
                            variant="ghost"
                            size="compact"
                            onClick={() => setEditingId(null)}
                          >
                            Cancel
                          </Button>
                        </div>
                      ) : (
                        <div className="group flex items-start justify-between">
                          <div>
                            <p className="text-sm text-text-primary">
                              <span className="font-medium">{fact.attribute}:</span>{" "}
                              {fact.value}
                            </p>
                          </div>
                          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => handleEdit(fact)}
                              className="text-text-tertiary hover:text-text-primary p-1"
                            >
                              <Edit3 size={12} />
                            </button>
                            <button
                              onClick={() => deleteMemory(fact.id)}
                              className="text-text-tertiary hover:text-status-conflict p-1"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Wipe confirmation modal */}
      <Modal open={showWipe} onClose={() => setShowWipe(false)} title="Wipe All Memories">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-status-warning text-sm">
            <AlertTriangle size={16} />
            This action cannot be undone.
          </div>
          <p className="text-sm text-text-secondary">
            Type <strong>DELETE ALL</strong> to confirm.
          </p>
          <Input
            value={wipeConfirm}
            onChange={(e) => setWipeConfirm(e.target.value)}
            placeholder="Type DELETE ALL"
          />
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setShowWipe(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleWipe} disabled={wipeConfirm !== "DELETE ALL"}>
              Wipe All
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

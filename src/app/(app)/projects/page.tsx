"use client";

import { useEffect, useState } from "react";
import { Plus, AlertTriangle } from "lucide-react";
import { useProjectStore, type Project } from "@/stores/useProjectStore";
import { Card, CardTitle, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";

export default function ProjectsPage() {
  const { projects, selectedProject, loading, fetchProjects, fetchProject, createProject } =
    useProjectStore();
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleCreate = async () => {
    if (!newName.trim()) return;
    await createProject({ name: newName.trim(), description: newDesc.trim() || undefined });
    setShowCreate(false);
    setNewName("");
    setNewDesc("");
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="font-mono text-lg font-medium text-text-primary">Projects</h1>
        <Button size="compact" onClick={() => setShowCreate(true)}>
          <Plus size={14} /> New Project
        </Button>
      </div>

      {loading && projects.length === 0 ? (
        <p className="text-sm text-text-tertiary">Loading...</p>
      ) : projects.length === 0 ? (
        <p className="text-sm text-text-tertiary">No projects yet. Create one to get started.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => fetchProject(project.id)}
            />
          ))}
        </div>
      )}

      {/* Project detail panel */}
      {selectedProject && (
        <div className="mt-4 border-t border-border-subtle pt-4">
          <div className="flex items-center gap-3 mb-4">
            <h2 className="font-mono text-base font-medium text-text-primary">
              {selectedProject.name}
            </h2>
            {selectedProject.is_at_risk && (
              <span className="flex items-center gap-1 text-xs text-status-warning">
                <AlertTriangle size={12} /> At Risk
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Card>
              <CardTitle>Progress</CardTitle>
              <CardContent>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 rounded-full bg-bg-elevated overflow-hidden">
                    <div
                      className="h-full rounded-full bg-accent transition-all duration-500"
                      style={{ width: `${selectedProject.progress}%` }}
                    />
                  </div>
                  <span className="text-sm font-mono text-text-primary">
                    {selectedProject.progress}%
                  </span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardTitle>Milestones</CardTitle>
              <CardContent>
                {selectedProject.milestones.length > 0 ? (
                  <ul className="space-y-2">
                    {selectedProject.milestones.map((m) => (
                      <li key={m.id} className="flex items-center gap-2 text-xs">
                        <span
                          className={`h-2 w-2 rounded-full ${m.is_completed ? "bg-status-success" : "bg-border-default"}`}
                        />
                        <span className={m.is_completed ? "line-through text-text-tertiary" : "text-text-primary"}>
                          {m.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-text-tertiary">No milestones</p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Create modal */}
      <Modal open={showCreate} onClose={() => setShowCreate(false)} title="New Project">
        <div className="flex flex-col gap-3">
          <Input
            placeholder="Project name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <Input
            placeholder="Description (optional)"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
          />
          <div className="flex justify-end gap-2 mt-2">
            <Button variant="ghost" onClick={() => setShowCreate(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreate}>Create</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function ProjectCard({ project, onClick }: { project: Project; onClick: () => void }) {
  return (
    <Card hoverable className="cursor-pointer" onClick={onClick}>
      <CardTitle>{project.name}</CardTitle>
      <CardContent>
        {project.description && (
          <p className="text-xs text-text-tertiary line-clamp-2 mb-2">{project.description}</p>
        )}
        <div className="flex items-center justify-between text-xs text-text-tertiary">
          <span className="capitalize">{project.status}</span>
          {project.deadline && (
            <span>
              Due {new Date(project.deadline).toLocaleDateString()}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

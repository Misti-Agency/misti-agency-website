"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Save } from "lucide-react";

export interface ClientOption {
  id: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  client_id: string;
  client_name: string;
  client_email: string;
  title: string;
  service_category: string | null;
  description: string | null;
  status: "onboarding" | "in_progress" | "review" | "completed" | "on_hold" | "cancelled";
  progress_percent: number;
  start_date: string | null;
  target_date: string | null;
  created_at: string;
}

export function AdminProjectsManager({
  clients,
  initialProjects,
}: {
  clients: ClientOption[];
  initialProjects: ProjectItem[];
}) {
  const router = useRouter();
  const [projects, setProjects] = useState(initialProjects);
  const [showForm, setShowForm] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [clientId, setClientId] = useState(clients[0]?.id || "");
  const [title, setTitle] = useState("");
  const [serviceCategory, setServiceCategory] = useState("Website Development");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [targetDate, setTargetDate] = useState("");
  const [creating, setCreating] = useState(false);

  const [progressDraft, setProgressDraft] = useState<Record<string, number>>(() =>
    Object.fromEntries(initialProjects.map((p) => [p.id, p.progress_percent]))
  );

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    if (!clientId || !title.trim()) return;
    setCreating(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/v1/admin/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          client_id: clientId,
          title: title.trim(),
          service_category: serviceCategory,
          description: description.trim() || null,
          status: "onboarding",
          progress_percent: 0,
          start_date: startDate || null,
          target_date: targetDate || null,
        }),
      });
      if (!res.ok) throw new Error("Create failed");
      const json = await res.json();
      const chosen = clients.find((c) => c.id === clientId);
      const created: ProjectItem = {
        ...json.project,
        client_name: chosen?.label.split(" (")[0] || "Client",
        client_email: chosen?.label.match(/\(([^)]+)\)/)?.[1] || "",
      };
      setProjects((prev) => [created, ...prev]);
      setProgressDraft((prev) => ({ ...prev, [created.id]: 0 }));
      setTitle("");
      setDescription("");
      setStartDate("");
      setTargetDate("");
      setShowForm(false);
      setFeedback("Project created and visible in the client portal.");
      router.refresh();
    } catch {
      setFeedback("Failed to create project.");
    } finally {
      setCreating(false);
    }
  }

  async function updateProject(
    id: string,
    payload: { status?: ProjectItem["status"]; progress_percent?: number }
  ) {
    setBusyId(id);
    setFeedback(null);
    try {
      const res = await fetch(`/api/v1/admin/projects/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Update failed");
      setProjects((prev) =>
        prev.map((p) => (p.id === id ? { ...p, ...payload } : p))
      );
      setFeedback("Project updated.");
      router.refresh();
    } catch {
      setFeedback("Could not update project.");
    } finally {
      setBusyId(null);
    }
  }

  async function deleteProject(id: string) {
    if (!window.confirm("Delete this project permanently?")) return;
    setBusyId(id);
    setFeedback(null);
    try {
      const res = await fetch(`/api/v1/admin/projects/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      setProjects((prev) => prev.filter((p) => p.id !== id));
      router.refresh();
    } catch {
      setFeedback("Could not delete project.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setShowForm((s) => !s)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
        >
          <Plus className="h-4 w-4" />
          {showForm ? "Cancel" : "Create Client Project"}
        </button>
        {feedback && (
          <span className="text-xs font-medium text-emerald-700">{feedback}</span>
        )}
      </div>

      {showForm && (
        <form
          onSubmit={handleCreate}
          className="grid gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-2"
        >
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Client Account *
            </label>
            <select
              required
              value={clientId}
              onChange={(e) => setClientId(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
            >
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Project Title *
            </label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. E-Commerce Web Platform"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Service Category
            </label>
            <select
              value={serviceCategory}
              onChange={(e) => setServiceCategory(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
            >
              <option>Website Development</option>
              <option>Software Development</option>
              <option>App Development</option>
              <option>Game Development</option>
              <option>AI Automation</option>
              <option>Design & Branding</option>
              <option>Digital Growth</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Target Date
              </label>
              <input
                type="date"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Description / Scope
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Deliverables, milestones, or client notes..."
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={creating || !clients.length}
              className="rounded-lg bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
            >
              {creating ? "Creating..." : "Save Project"}
            </button>
          </div>
        </form>
      )}

      {projects.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          No projects created yet. Click &ldquo;Create Client Project&rdquo; to add one.
        </div>
      ) : (
        <div className="space-y-3">
          {projects.map((p) => (
            <div
              key={p.id}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    {p.title}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Client: {p.client_name} ({p.client_email})
                    {p.service_category ? ` · ${p.service_category}` : ""}
                    {p.target_date ? ` · Target: ${p.target_date}` : ""}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={p.status}
                    disabled={busyId === p.id}
                    onChange={(e) =>
                      updateProject(p.id, {
                        status: e.target.value as ProjectItem["status"],
                      })
                    }
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700"
                  >
                    <option value="onboarding">Onboarding</option>
                    <option value="in_progress">In Progress</option>
                    <option value="review">Review</option>
                    <option value="completed">Completed</option>
                    <option value="on_hold">On Hold</option>
                    <option value="cancelled">Cancelled</option>
                  </select>

                  <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1">
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={progressDraft[p.id] ?? p.progress_percent}
                      onChange={(e) =>
                        setProgressDraft((prev) => ({
                          ...prev,
                          [p.id]: Math.max(0, Math.min(100, Number(e.target.value) || 0)),
                        }))
                      }
                      className="w-12 bg-transparent text-right text-xs font-semibold text-slate-800 focus:outline-none"
                    />
                    <span className="text-xs text-slate-500">%</span>
                  </div>

                  <button
                    type="button"
                    disabled={busyId === p.id}
                    onClick={() =>
                      updateProject(p.id, {
                        progress_percent: progressDraft[p.id] ?? p.progress_percent,
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <Save className="h-3.5 w-3.5" /> Update %
                  </button>

                  <button
                    type="button"
                    disabled={busyId === p.id}
                    onClick={() => deleteProject(p.id)}
                    className="inline-flex items-center justify-center rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
                    title="Delete project"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {p.description && (
                <p className="mt-2.5 text-xs text-slate-600">{p.description}</p>
              )}

              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-sky-600 transition-all"
                  style={{ width: `${p.progress_percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

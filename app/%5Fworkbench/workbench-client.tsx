"use client";

import React, { useState } from "react";
import {
  Lock,
  Unlock,
  Save,
  RotateCcw,
  ExternalLink,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  FileCode,
  FolderGit2,
  Cpu,
  User,
  Share2,
  LogOut,
  Sparkles,
  Copy,
  Check,
} from "lucide-react";
import { type PortfolioData } from "@/app/data";
import {
  login,
  logout,
  savePortfolioData,
  resetToDefault,
} from "./actions";

interface WorkbenchClientProps {
  initialData: PortfolioData;
  initialAuth: boolean;
  storageInfo: {
    isRedisConfigured: boolean;
    defaultPasswordActive: boolean;
  };
}

export const WorkbenchClient: React.FC<WorkbenchClientProps> = ({
  initialData,
  initialAuth,
  storageInfo,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(initialAuth);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [data, setData] = useState<PortfolioData>(initialData);
  const [activeTab, setActiveTab] = useState<
    "projects" | "skills" | "personal" | "social" | "raw"
  >("projects");
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [jsonText, setJsonText] = useState(JSON.stringify(initialData, null, 2));
  const [jsonError, setJsonError] = useState<string | null>(null);
  const [copiedTS, setCopiedTS] = useState(false);

  // Authentication handler
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const res = await login(password);
    if (res.success) {
      setIsAuthenticated(true);
      setPassword("");
    } else {
      setAuthError(res.error || "Authentication failed.");
    }
  };

  const handleLogout = async () => {
    await logout();
    setIsAuthenticated(false);
  };

  // Save handler
  const handleSave = async () => {
    setIsSaving(true);
    setSaveSuccess(null);
    setSaveError(null);

    let dataToSave = data;

    // If on raw JSON tab, parse text
    if (activeTab === "raw") {
      try {
        dataToSave = JSON.parse(jsonText);
        setData(dataToSave);
        setJsonError(null);
      } catch (err: unknown) {
        setIsSaving(false);
        const message = err instanceof Error ? err.message : "Invalid JSON";
        setJsonError(`JSON Syntax Error: ${message}`);
        return;
      }
    }

    const res = await savePortfolioData(dataToSave);
    setIsSaving(false);

    if (res.success) {
      setSaveSuccess(
        `Published successfully! Live site cache updated at ${new Date().toLocaleTimeString()}.`
      );
      setTimeout(() => setSaveSuccess(null), 6000);
    } else {
      setSaveError(res.error || "Failed to save portfolio.");
    }
  };

  // Reset handler
  const handleReset = async () => {
    if (
      !confirm(
        "Are you sure you want to reset all remote changes back to codebase defaults?"
      )
    ) {
      return;
    }
    setIsSaving(true);
    await resetToDefault();
    setData(initialData);
    setJsonText(JSON.stringify(initialData, null, 2));
    setIsSaving(false);
    setSaveSuccess("Reset to code defaults completed.");
    setTimeout(() => setSaveSuccess(null), 4000);
  };

  // Sync JSON text when switching to raw tab
  const handleTabChange = (
    tab: "projects" | "skills" | "personal" | "social" | "raw"
  ) => {
    if (tab === "raw") {
      setJsonText(JSON.stringify(data, null, 2));
      setJsonError(null);
    } else if (activeTab === "raw") {
      try {
        const parsed = JSON.parse(jsonText);
        setData(parsed);
        setJsonError(null);
      } catch {
        // Invalid JSON, stay on tab
        setJsonError("Fix JSON syntax before switching tabs.");
        return;
      }
    }
    setActiveTab(tab);
  };

  // ========================
  // 1. LOGIN GATE
  // ========================
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[#f8f7f3] text-zinc-900">
        <div className="w-full max-w-md p-6 sm:p-8 rounded-[24px] bg-white border border-black/10 shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-2xl bg-[var(--claude-color,#f4430c)]/10 text-[var(--claude-color,#f4430c)] flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--claude-color,#f4430c)] font-semibold">
                Secret Studio
              </span>
              <h1 className="text-xl font-bold tracking-tight text-zinc-900">
                Portfolio Workbench
              </h1>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="password"
                className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 mb-1.5"
              >
                Access Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password..."
                autoFocus
                className="w-full px-4 py-2.5 rounded-xl border border-black/15 bg-zinc-50 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[var(--claude-color,#f4430c)]/30 focus:border-[var(--claude-color,#f4430c)]"
              />
            </div>

            {authError && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 text-red-700 text-xs font-medium border border-red-200">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            {storageInfo.defaultPasswordActive && (
              <p className="text-[11.5px] text-zinc-500 leading-relaxed">
                Tip: Default password is <code className="bg-zinc-100 px-1.5 py-0.5 rounded font-mono text-zinc-800">admin123</code>. You can set a custom <code className="bg-zinc-100 px-1.5 py-0.5 rounded font-mono text-zinc-800">WORKBENCH_PASSWORD</code> in your environment variables.
              </p>
            )}

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[var(--claude-color,#f4430c)] text-white text-sm font-semibold hover:opacity-95 active:scale-[0.99] transition-all shadow-sm"
            >
              <Unlock className="w-4 h-4" />
              <span>Unlock Studio</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ========================
  // 2. WORKBENCH DASHBOARD
  // ========================
  return (
    <div className="min-h-screen bg-[#f8f7f3] text-zinc-900 pb-28">
      {/* HEADER BAR */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-black/10 px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-[var(--claude-color,#f4430c)] text-white flex items-center justify-center font-bold text-sm shadow-sm">
            🛠️
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-base tracking-tight">
                Portfolio Workbench
              </span>
              {storageInfo.isRedisConfigured ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Cloud Redis Connected
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-100 text-amber-800 border border-amber-200">
                  Local / Node Sync Mode
                </span>
              )}
            </div>
            <p className="text-[11px] text-zinc-500 font-mono">
              Live updates via Next.js ISR on-demand cache
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-black/10 bg-black/5 hover:bg-black/10 text-xs font-semibold text-zinc-700 transition-all"
          >
            <span>Live Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-xs font-semibold text-red-700 transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-black/10 bg-white hover:bg-zinc-100 text-xs font-semibold text-zinc-600 transition-all"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Lock</span>
          </button>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-6">
        {/* TABS */}
        <div className="flex items-center gap-1 border-b border-black/10 pb-2 overflow-x-auto">
          {[
            { id: "projects", label: "Projects", icon: FolderGit2 },
            { id: "skills", label: "Skills & Stack", icon: Cpu },
            { id: "personal", label: "Personal & Hero", icon: User },
            { id: "social", label: "Social Links", icon: Share2 },
            { id: "raw", label: "Raw JSON", icon: FileCode },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id as typeof activeTab)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  isActive
                    ? "bg-[var(--claude-color,#f4430c)] text-white shadow-sm"
                    : "text-zinc-600 hover:bg-black/5"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* FEEDBACK BANNERS */}
        {saveSuccess && (
          <div className="mt-4 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{saveSuccess}</span>
          </div>
        )}
        {saveError && (
          <div className="mt-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs font-medium flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{saveError}</span>
          </div>
        )}

        {/* TAB CONTENT */}
        <div className="mt-6">
          {/* TAB 1: PROJECTS */}
          {activeTab === "projects" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold">Projects ({data.projects.items.length})</h2>
                  <p className="text-xs text-zinc-500">
                    Add, edit, or customize the shipped project cases.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const nextNum = (data.projects.items.length + 1)
                      .toString()
                      .padStart(2, "0");
                    const newProj = {
                      id: `project-${Date.now()}`,
                      number: nextNum,
                      name: "New Project",
                      year: "2026",
                      description: `**Application:**\nProject overview here.\n\n**Contributions:**\n- **Feature Name:** Description of contribution.`,
                      tags: ["TypeScript", "Next.js", "React"],
                      liveUrl: "https://example.com",
                      sourceUrl: "",
                      logo: "",
                    };
                    setData({
                      ...data,
                      projects: {
                        ...data.projects,
                        items: [...data.projects.items, newProj],
                      },
                    });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black text-white text-xs font-semibold hover:bg-zinc-800"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Project</span>
                </button>
              </div>

              {data.projects.items.map((proj, idx) => (
                <div
                  key={proj.id || idx}
                  className="p-5 sm:p-6 rounded-[20px] bg-white border border-black/10 shadow-sm space-y-4"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-black/8">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-zinc-100 text-zinc-700">
                        {proj.number}
                      </span>
                      <span className="font-bold text-base text-zinc-900">
                        {proj.name}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm(`Delete project "${proj.name}"?`)) {
                          setData({
                            ...data,
                            projects: {
                              ...data.projects,
                              items: data.projects.items.filter(
                                (_, i) => i !== idx
                              ),
                            },
                          });
                        }
                      }}
                      className="text-red-500 hover:text-red-700 p-1.5 rounded-lg hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase text-zinc-500 mb-1">
                        Project Name
                      </label>
                      <input
                        type="text"
                        value={proj.name}
                        onChange={(e) => {
                          const updated = [...data.projects.items];
                          updated[idx] = { ...proj, name: e.target.value };
                          setData({
                            ...data,
                            projects: { ...data.projects, items: updated },
                          });
                        }}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-black/15 bg-zinc-50 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold uppercase text-zinc-500 mb-1">
                        Year
                      </label>
                      <input
                        type="text"
                        value={proj.year}
                        onChange={(e) => {
                          const updated = [...data.projects.items];
                          updated[idx] = { ...proj, year: e.target.value };
                          setData({
                            ...data,
                            projects: { ...data.projects, items: updated },
                          });
                        }}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-black/15 bg-zinc-50 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold uppercase text-zinc-500 mb-1">
                        Logo Path / URL
                      </label>
                      <input
                        type="text"
                        value={proj.logo || ""}
                        onChange={(e) => {
                          const updated = [...data.projects.items];
                          updated[idx] = { ...proj, logo: e.target.value };
                          setData({
                            ...data,
                            projects: { ...data.projects, items: updated },
                          });
                        }}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-black/15 bg-zinc-50 font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase text-zinc-500 mb-1">
                        Live URL
                      </label>
                      <input
                        type="text"
                        value={proj.liveUrl || ""}
                        onChange={(e) => {
                          const updated = [...data.projects.items];
                          updated[idx] = { ...proj, liveUrl: e.target.value };
                          setData({
                            ...data,
                            projects: { ...data.projects, items: updated },
                          });
                        }}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-black/15 bg-zinc-50 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold uppercase text-zinc-500 mb-1">
                        Source Code URL
                      </label>
                      <input
                        type="text"
                        value={proj.sourceUrl || ""}
                        onChange={(e) => {
                          const updated = [...data.projects.items];
                          updated[idx] = { ...proj, sourceUrl: e.target.value };
                          setData({
                            ...data,
                            projects: { ...data.projects, items: updated },
                          });
                        }}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-black/15 bg-zinc-50 font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase text-zinc-500 mb-1">
                      Tags (Comma separated)
                    </label>
                    <input
                      type="text"
                      value={proj.tags.join(", ")}
                      onChange={(e) => {
                        const tags = e.target.value
                          .split(",")
                          .map((t) => t.trim())
                          .filter(Boolean);
                        const updated = [...data.projects.items];
                        updated[idx] = { ...proj, tags };
                        setData({
                          ...data,
                          projects: { ...data.projects, items: updated },
                        });
                      }}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-black/15 bg-zinc-50 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase text-zinc-500 mb-1">
                      Description & Contributions (Markdown supported)
                    </label>
                    <textarea
                      rows={8}
                      value={proj.description}
                      onChange={(e) => {
                        const updated = [...data.projects.items];
                        updated[idx] = {
                          ...proj,
                          description: e.target.value,
                        };
                        setData({
                          ...data,
                          projects: { ...data.projects, items: updated },
                        });
                      }}
                      className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-black/15 bg-zinc-50 leading-relaxed"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 2: SKILLS */}
          {activeTab === "skills" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-bold">Skills & Technologies</h2>
                <p className="text-xs text-zinc-500">
                  Update categorized toolkits and the bottom marquee ticker.
                </p>
              </div>

              {/* Categorized groups */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(
                  [
                    { key: "languages", label: "01. Languages" },
                    { key: "frameworks", label: "02. Frameworks & Runtimes" },
                    { key: "databases", label: "03. Databases" },
                    { key: "orm", label: "04. ORM & ODM" },
                    { key: "infrastructure", label: "05. Infrastructure" },
                    { key: "tools", label: "06. Tools & Design" },
                  ] as const
                ).map((cat) => {
                  const group = data.toolkit[cat.key];
                  return (
                    <div
                      key={cat.key}
                      className="p-5 rounded-[20px] bg-white border border-black/10 shadow-sm space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-zinc-900">
                          {cat.label}
                        </span>
                        <span className="text-base">{group.icon}</span>
                      </div>
                      <p className="text-[11px] text-zinc-500">
                        Items (Comma separated):
                      </p>
                      <input
                        type="text"
                        value={group.items.map((i) => i.name).join(", ")}
                        onChange={(e) => {
                          const names = e.target.value
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean);
                          const newItems = names.map((name) => {
                            const existing = group.items.find(
                              (i) => i.name.toLowerCase() === name.toLowerCase()
                            );
                            return {
                              name,
                              isDailyDriver: existing
                                ? existing.isDailyDriver
                                : true,
                            };
                          });
                          setData({
                            ...data,
                            toolkit: {
                              ...data.toolkit,
                              [cat.key]: {
                                ...group,
                                items: newItems,
                              },
                            },
                          });
                        }}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-black/15 bg-zinc-50 font-mono"
                      />
                    </div>
                  );
                })}
              </div>

              {/* Marquee ticker */}
              <div className="p-5 rounded-[20px] bg-white border border-black/10 shadow-sm space-y-3">
                <span className="font-bold text-sm text-zinc-900 block">
                  Continuous Marquee Ticker
                </span>
                <p className="text-[11px] text-zinc-500">
                  Technologies sliding in the continuous ticker (comma
                  separated):
                </p>
                <textarea
                  rows={3}
                  value={data.toolkit.marquee.join(", ")}
                  onChange={(e) => {
                    const marquee = e.target.value
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean);
                    setData({
                      ...data,
                      toolkit: { ...data.toolkit, marquee },
                    });
                  }}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-black/15 bg-zinc-50 font-mono"
                />
              </div>
            </div>
          )}

          {/* TAB 3: PERSONAL & HERO */}
          {activeTab === "personal" && (
            <div className="p-6 rounded-[20px] bg-white border border-black/10 shadow-sm space-y-4">
              <h2 className="text-lg font-bold">Personal & Hero Content</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase text-zinc-500 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={data.personal.name}
                    onChange={(e) =>
                      setData({
                        ...data,
                        personal: { ...data.personal, name: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 text-sm rounded-lg border border-black/15 bg-zinc-50"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase text-zinc-500 mb-1">
                    Short Name
                  </label>
                  <input
                    type="text"
                    value={data.personal.shortName}
                    onChange={(e) =>
                      setData({
                        ...data,
                        personal: {
                          ...data.personal,
                          shortName: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3 py-2 text-sm rounded-lg border border-black/15 bg-zinc-50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase text-zinc-500 mb-1">
                    Job Title
                  </label>
                  <input
                    type="text"
                    value={data.personal.title}
                    onChange={(e) =>
                      setData({
                        ...data,
                        personal: { ...data.personal, title: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 text-sm rounded-lg border border-black/15 bg-zinc-50"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase text-zinc-500 mb-1">
                    Punchline
                  </label>
                  <input
                    type="text"
                    value={data.personal.punchline}
                    onChange={(e) =>
                      setData({
                        ...data,
                        personal: {
                          ...data.personal,
                          punchline: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3 py-2 text-sm rounded-lg border border-black/15 bg-zinc-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase text-zinc-500 mb-1">
                  Resume URL (Google Docs / PDF Link)
                </label>
                <input
                  type="text"
                  value={data.personal.resumeUrl}
                  onChange={(e) => {
                    const val = e.target.value;
                    const updatedSocial = data.social.map((s) =>
                      s.id === "resume" ? { ...s, href: val } : s
                    );
                    setData({
                      ...data,
                      personal: { ...data.personal, resumeUrl: val },
                      hero: {
                        ...data.hero,
                        cta: {
                          ...data.hero.cta,
                          resume: { ...data.hero.cta.resume, href: val },
                        },
                      },
                      social: updatedSocial,
                    });
                  }}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-black/15 bg-zinc-50 font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase text-zinc-500 mb-1">
                  Hero Paragraph Description
                </label>
                <textarea
                  rows={4}
                  value={data.hero.description}
                  onChange={(e) =>
                    setData({
                      ...data,
                      hero: { ...data.hero, description: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 text-sm rounded-lg border border-black/15 bg-zinc-50 font-mono text-xs leading-relaxed"
                />
              </div>
            </div>
          )}

          {/* TAB 4: SOCIAL LINKS */}
          {activeTab === "social" && (
            <div className="p-6 rounded-[20px] bg-white border border-black/10 shadow-sm space-y-4">
              <h2 className="text-lg font-bold">Social & Contact Links</h2>
              <div className="space-y-3">
                {data.social.map((soc, idx) => (
                  <div
                    key={soc.id || idx}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-xl border border-black/10 bg-zinc-50"
                  >
                    <div>
                      <span className="text-[11px] font-semibold uppercase text-zinc-500 block mb-1">
                        Platform: {soc.name}
                      </span>
                      <input
                        type="text"
                        value={soc.handle}
                        onChange={(e) => {
                          const updated = [...data.social];
                          updated[idx] = { ...soc, handle: e.target.value };
                          setData({ ...data, social: updated });
                        }}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-black/15 bg-white font-mono"
                        placeholder="Display handle"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-[11px] font-semibold uppercase text-zinc-500 block mb-1">
                        URL
                      </span>
                      <input
                        type="text"
                        value={soc.href}
                        onChange={(e) => {
                          const updated = [...data.social];
                          updated[idx] = { ...soc, href: e.target.value };
                          setData({ ...data, social: updated });
                        }}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-black/15 bg-white font-mono"
                        placeholder="Link URL"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: RAW JSON */}
          {activeTab === "raw" && (
            <div className="p-6 rounded-[20px] bg-white border border-black/10 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold">Raw JSON Editor</h2>
                  <p className="text-xs text-zinc-500">
                    Direct access to your complete portfolio dataset.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        const parsed = JSON.parse(jsonText);
                        const tsCode = `export const PORTFOLIO_DATA = ${JSON.stringify(
                          parsed,
                          null,
                          2
                        )} as const;\n`;
                        await navigator.clipboard.writeText(tsCode);
                        setCopiedTS(true);
                        setTimeout(() => setCopiedTS(false), 2500);
                      } catch {
                        alert("Invalid JSON syntax. Fix syntax before copying.");
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-black/10 bg-zinc-100 hover:bg-zinc-200 text-xs font-semibold text-zinc-800 transition-colors"
                  >
                    {copiedTS ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Copied TS!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-zinc-600" />
                        <span>Copy TypeScript</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      try {
                        const formatted = JSON.stringify(
                          JSON.parse(jsonText),
                          null,
                          2
                        );
                        setJsonText(formatted);
                        setJsonError(null);
                      } catch (e: unknown) {
                        const msg = e instanceof Error ? e.message : "Invalid JSON";
                        setJsonError(`JSON Syntax Error: ${msg}`);
                      }
                    }}
                    className="px-3 py-1.5 rounded-lg border border-black/10 bg-zinc-100 hover:bg-zinc-200 text-xs font-semibold text-zinc-800 transition-colors"
                  >
                    Format JSON
                  </button>
                </div>
              </div>

              {jsonError && (
                <div className="p-3 rounded-lg bg-red-50 text-red-700 text-xs font-medium border border-red-200">
                  {jsonError}
                </div>
              )}

              <textarea
                rows={22}
                value={jsonText}
                onChange={(e) => setJsonText(e.target.value)}
                className="w-full p-4 rounded-xl border border-black/15 bg-zinc-950 text-emerald-400 font-mono text-xs leading-relaxed focus:outline-none"
                spellCheck={false}
              />
            </div>
          )}
        </div>
      </main>

      {/* FIXED BOTTOM ACTION BAR */}
      <div className="fixed bottom-0 inset-x-0 bg-white/90 backdrop-blur-md border-t border-black/10 py-3.5 px-4 sm:px-8 z-50">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <Sparkles className="w-4 h-4 text-[var(--claude-color,#f4430c)]" />
            <span className="hidden sm:inline">
              Changes apply instantly across production without redeploying.
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={isSaving}
              onClick={handleSave}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--claude-color,#f4430c)] text-white text-sm font-semibold hover:opacity-95 active:scale-[0.98] transition-all shadow-md disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{isSaving ? "Publishing..." : "Save & Publish Live"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

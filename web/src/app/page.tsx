"use client";

import { useEffect, useMemo, useState } from "react";
import {
  PlatformShare,
  ShareInput,
  generatePlatformShares,
  getHashtagSuggestions,
} from "@/lib/shareGenerator";
import { SharePreview } from "@/components/SharePreview";

const HERO_GRADIENT =
  "bg-[radial-gradient(circle_at_top,_#e0f2fe,_transparent_45%),radial-gradient(circle_at_bottom,_#f8fafc,_transparent_45%)]";

const DEFAULT_INPUT: ShareInput = {
  title: "",
  summary: "",
  url: "",
  tags: [],
  tone: "professional",
};

const TONE_LABELS: Record<ShareInput["tone"], string> = {
  professional: "Professional",
  friendly: "Friendly",
  excited: "Bold & Excited",
};

function parseTags(text: string): string[] {
  return text
    .split(/[,\n]/)
    .map((part) => part.trim())
    .filter(Boolean);
}

export default function Home() {
  const [input, setInput] = useState<ShareInput>(DEFAULT_INPUT);
  const [tagsDraft, setTagsDraft] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");
  const [autoPublish, setAutoPublish] = useState(true);
  const [copyToast, setCopyToast] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    if (!copyToast) return;

    const timeout = setTimeout(() => setCopyToast(""), 2400);
    return () => clearTimeout(timeout);
  }, [copyToast]);

  const suggestions = useMemo(() => getHashtagSuggestions(input.summary), [
    input.summary,
  ]);

  const shares = useMemo<PlatformShare[]>(() => {
    if (!input.title.trim() || !input.summary.trim()) {
      return [];
    }
    return generatePlatformShares(input);
  }, [input]);

  const pipelineReady =
    input.title.trim().length > 4 &&
    input.summary.trim().length > 30 &&
    Boolean(input.url);

  async function copySnippet(content: string) {
    try {
      await navigator.clipboard.writeText(content);
      setCopyToast("Copied share text to clipboard");
    } catch {
      setCopyToast("Clipboard copy failed");
    }
  }

  function handleTagsChange(nextValue: string) {
    setTagsDraft(nextValue);
    setInput((current) => ({
      ...current,
      tags: parseTags(nextValue),
    }));
  }

  function handleSuggestionInsert(tag: string) {
    const currentTags = parseTags(tagsDraft);
    const normalizedCurrent = currentTags.map((value) =>
      value.replace(/^#/, "").toLowerCase()
    );
    const normalizedTag = tag.replace(/^#/, "").toLowerCase();
    if (normalizedCurrent.includes(normalizedTag)) return;
    const appended = `${tagsDraft ? `${tagsDraft}, ` : ""}${tag}`;
    handleTagsChange(appended);
    setShowSuggestions(false);
  }

  function updateField(field: keyof ShareInput) {
    return (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setInput((current) => ({
        ...current,
        [field]: event.target.value,
      }));
  }

  return (
    <div
      className={`min-h-screen w-full bg-slate-50 px-4 py-12 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 ${HERO_GRADIENT}`}
    >
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-10">
        <header className="flex flex-col gap-6 rounded-3xl border border-zinc-200 bg-white/80 p-10 shadow-xl backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/80">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-sky-500">
              Automatic Blog Distribution
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Autopilot for social-ready blog shares.
            </h1>
            <p className="mt-3 max-w-2xl text-lg text-zinc-600 dark:text-zinc-300">
              Drop your blog draft and instantly craft optimized posts for
              Twitter, LinkedIn, Facebook, Instagram, and Threads. Schedule,
              tweak tone, and ship everywhere in seconds.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/60 p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-500 text-white">
                ⚡️
              </span>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-sky-600 dark:text-sky-400">
                  Smart Copy
                </p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Tone-aware copy that respects platform limits.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/60 p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500 text-white">
                🗓️
              </span>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-amber-600 dark:text-amber-400">
                  Scheduling
                </p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Plan coordinated drops across every network.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/60 p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-white">
                📊
              </span>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
                  Consistency
                </p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Keep every launch aligned with your narrative.
                </p>
              </div>
            </div>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.15fr_minmax(300px,_0.9fr)]">
          <div className="flex flex-col gap-6 rounded-3xl border border-zinc-200 bg-white/80 p-8 shadow-lg backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/70">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-semibold">Blog Input</h2>
              {copyToast ? (
                <span className="text-xs font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
                  {copyToast}
                </span>
              ) : null}
            </div>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
                Title
              </span>
              <input
                type="text"
                value={input.title}
                onChange={updateField("title")}
                placeholder="How to scale content distribution"
                className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-base shadow-sm transition focus:border-sky-400 focus:outline-none focus:ring focus:ring-sky-100 dark:border-zinc-700 dark:bg-zinc-900"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
                One-liner / Summary
              </span>
              <textarea
                value={input.summary}
                onChange={updateField("summary")}
                rows={5}
                placeholder="We breakdown the systems that help teams promote new blog posts across every social channel in under 10 minutes."
                className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-base shadow-sm transition focus:border-sky-400 focus:outline-none focus:ring focus:ring-sky-100 dark:border-zinc-700 dark:bg-zinc-900"
              />
            </label>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
                  Blog URL
                </span>
                <input
                  type="url"
                  value={input.url}
                  onChange={updateField("url")}
                  placeholder="https://example.com/blog/content-ops"
                  className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-base shadow-sm transition focus:border-sky-400 focus:outline-none focus:ring focus:ring-sky-100 dark:border-zinc-700 dark:bg-zinc-900"
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
                  Tone
                </span>
                <select
                  value={input.tone}
                  onChange={(event) =>
                    setInput((current) => ({
                      ...current,
                      tone: event.target.value as ShareInput["tone"],
                    }))
                  }
                  className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-base shadow-sm transition focus:border-sky-400 focus:outline-none focus:ring focus:ring-sky-100 dark:border-zinc-700 dark:bg-zinc-900"
                >
                  {Object.entries(TONE_LABELS).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
                  Tags / Hashtags
                </span>
                {suggestions.length > 0 ? (
                  <button
                    onClick={() => setShowSuggestions((value) => !value)}
                    className="text-xs font-semibold uppercase tracking-wide text-sky-600 hover:text-sky-500 dark:text-sky-400"
                  >
                    {showSuggestions ? "Hide suggestions" : "Smart suggestions"}
                  </button>
                ) : null}
              </div>
              <textarea
                value={tagsDraft}
                onChange={(event) => handleTagsChange(event.target.value)}
                rows={2}
                placeholder="#ContentOps, #Marketing, Launch"
                className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-base shadow-sm transition focus:border-sky-400 focus:outline-none focus:ring focus:ring-sky-100 dark:border-zinc-700 dark:bg-zinc-900"
              />
              {showSuggestions ? (
                <div className="flex flex-wrap gap-2">
                  {suggestions.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => handleSuggestionInsert(tag)}
                      className="rounded-full border border-sky-200 px-3 py-1 text-xs font-semibold text-sky-600 transition hover:border-sky-400 hover:bg-sky-50 dark:border-sky-600/40 dark:text-sky-300 dark:hover:bg-sky-600/10"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
                <input
                  type="checkbox"
                  checked={autoPublish}
                  onChange={(event) => setAutoPublish(event.target.checked)}
                  className="h-4 w-4 rounded border-zinc-300 text-sky-500 focus:ring-sky-400 dark:border-zinc-600"
                />
                <div>
                  <p className="text-sm font-semibold">Auto-publish workflow</p>
                  <p className="text-xs text-zinc-500">
                    Lock in when copy is ready, queue for release.
                  </p>
                </div>
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
                  Schedule drop
                </span>
                <input
                  type="datetime-local"
                  value={scheduledAt}
                  onChange={(event) => setScheduledAt(event.target.value)}
                  className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-base shadow-sm transition focus:border-sky-400 focus:outline-none focus:ring focus:ring-sky-100 dark:border-zinc-700 dark:bg-zinc-900"
                />
              </label>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-dashed border-sky-200 bg-sky-50/50 px-6 py-4 text-sm text-sky-700 dark:border-sky-700/70 dark:bg-sky-900/20 dark:text-sky-300">
              <div>
                <p className="font-semibold uppercase tracking-wide">
                  Pipeline status
                </p>
                <p className="text-xs text-sky-600/80 dark:text-sky-200/70">
                  {pipelineReady
                    ? "All checks green. Copy generated below."
                    : "Add title, summary, URL to activate the share engine."}
                </p>
              </div>
              <span className="text-lg">
                {pipelineReady ? "✅" : "🧪"}
              </span>
            </div>
          </div>

          <aside className="flex flex-col gap-5">
            <div className="rounded-3xl border border-zinc-200 bg-white/90 p-6 shadow-lg backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/80">
              <h2 className="text-lg font-semibold">
                Launch Timeline & Actions
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
                <li className="flex gap-3">
                  <span>1.</span>
                  <div>
                    <p className="font-semibold text-zinc-800 dark:text-zinc-200">
                      Generate platform copy
                    </p>
                    <p>
                      {pipelineReady
                        ? "Copy is live — review previews below."
                        : "Complete the input to trigger automatic copy."}
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span>2.</span>
                  <div>
                    <p className="font-semibold text-zinc-800 dark:text-zinc-200">
                      {autoPublish ? "Schedule auto-post" : "Manual review"}
                    </p>
                    <p>
                      {scheduledAt
                        ? `Scheduled for ${new Date(
                            scheduledAt
                          ).toLocaleString()}`
                        : "Pick a coordinated release time or send immediately."}
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span>3.</span>
                  <div>
                    <p className="font-semibold text-zinc-800 dark:text-zinc-200">
                      Prep assets
                    </p>
                    <p>
                      Keep a square hero image ready. Alt-text suggestions are
                      included per platform.
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-zinc-200 bg-white/80 p-6 shadow-lg backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/80">
              <h2 className="text-lg font-semibold">Distribution Insights</h2>
              <dl className="mt-4 space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
                <div className="flex items-start justify-between">
                  <dt>Channels ready</dt>
                  <dd>{shares.length}/5</dd>
                </div>
                <div className="flex items-start justify-between">
                  <dt>Tag coverage</dt>
                  <dd>{input.tags.length ? `${input.tags.length} tags` : "Add tags"}</dd>
                </div>
                <div className="flex items-start justify-between">
                  <dt>Upload checklist</dt>
                  <dd>{autoPublish ? "Auto-queue active" : "Manual handoff"}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </section>

        <section className="rounded-3xl border border-zinc-200 bg-white/80 p-8 shadow-xl backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/70">
          <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-semibold">Social Ready Output</h2>
              <p className="text-sm text-zinc-500">
                Platform-tailored copy, automatically trimmed and formatted.
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs uppercase tracking-wide text-zinc-500">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 px-3 py-1 text-sky-600 dark:border-sky-600/50 dark:text-sky-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Real-time
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 px-3 py-1 text-amber-600 dark:border-amber-600/40 dark:text-amber-300">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                Draft safe
              </span>
            </div>
          </header>

          {shares.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-zinc-300 bg-zinc-50/70 p-10 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900/40 dark:text-zinc-400">
              Add a descriptive summary and URL to see channel-specific copy.
            </div>
          ) : (
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {shares.map((share) => (
                <SharePreview
                  key={share.platform}
                  share={share}
                  onCopy={copySnippet}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

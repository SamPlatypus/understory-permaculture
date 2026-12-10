import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Shell } from "@/components/shell";
import { cn } from "@/lib/cn";
import {
  categories,
  knowledge,
  modulePrompts,
  searchKnowledge,
  starterQuestions,
  suggestionsFor,
  type Entry,
} from "@/lib/terrabot";

export const Route = createFileRoute("/messages")({
  validateSearch: (search: Record<string, unknown>): { topic?: string } => {
    const topic = typeof search.topic === "string" && search.topic ? search.topic : undefined;
    return topic ? { topic } : {};
  },
  component: TerraPage,
});

type ChatLine = {
  id: string;
  from: "user" | "bot";
  text: string;
};

const STORAGE_KEY = "understory-terrabot-v1";

function loadLines(): ChatLine[] {
  if (typeof sessionStorage === "undefined") return [];
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ChatLine[];
    return Array.isArray(parsed) ? parsed.slice(-40) : [];
  } catch {
    return [];
  }
}

function greeting(): ChatLine {
  return {
    id: "greet",
    from: "bot",
    text: "I’m TerraBot. I answer from the Understory notes on this device — the ethics, Holmgren’s twelve, and the 72-hour topics. I don’t call a server. Ask in your own words, or browse the syllabus.",
  };
}

function TerraPage() {
  const { topic } = Route.useSearch();
  const [lines, setLines] = useState<ChatLine[]>([greeting()]);
  const [hydrated, setHydrated] = useState(false);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const [chips, setChips] = useState<string[]>(starterQuestions);
  const [drawer, setDrawer] = useState(false);
  const [filter, setFilter] = useState<string>("All");
  const [principlesOnly, setPrinciplesOnly] = useState(false);
  const threadRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number>(0);

  useEffect(() => {
    const saved = loadLines();
    if (saved.length > 0) setLines(saved);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, hydrated]);

  useEffect(() => {
    threadRef.current?.scrollTo({ top: threadRef.current.scrollHeight });
  }, [lines, typing]);

  useEffect(() => {
    const prompt = topic ? modulePrompts[topic] : "";
    if (!prompt) return;
    const id = window.setTimeout(() => ask(prompt), 350);
    return () => window.clearTimeout(id);
    // Ask once when a module link opens this page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function ask(text: string) {
    const question = text.trim();
    if (!question || typing) return;
    const userLine: ChatLine = { id: `u-${Date.now()}`, from: "user", text: question };
    setLines((current) => [...current, userLine]);
    setDraft("");
    setTyping(true);
    setDrawer(false);
    const found = searchKnowledge(question);
    const wait = Math.min(900, 420 + question.length * 8);
    timer.current = window.setTimeout(() => {
      let reply: string;
      let nextChips: string[];
      if (found.confident && found.hits[0]) {
        const entry = found.hits[0].entry;
        reply = entry.answer;
        nextChips = suggestionsFor(entry).map((item) => item.question);
      } else {
        const near = found.hits.slice(0, 3).map((hit) => hit.entry);
        const fallback = near.length > 0 ? near : knowledge.slice(0, 3);
        reply = near.length
          ? `I don’t have a direct note for that. The closest topics in the syllabus are below — try one, or browse by category.`
          : `I only answer from the course notes, and that question didn’t match them. Start with the ethics, the zones, or a principle.`;
        nextChips = fallback.map((item) => item.question);
      }
      setLines((current) => [...current, { id: `b-${Date.now()}`, from: "bot", text: reply }]);
      setChips(nextChips);
      setTyping(false);
    }, wait);
  }

  const visible = knowledge.filter((entry) => {
    if (principlesOnly && !entry.principle) return false;
    if (filter !== "All" && entry.category !== filter) return false;
    return true;
  });

  return (
    <Shell>
      <div className="overflow-hidden rounded-lg border border-line bg-paper text-ink shadow-md">
        <header className="flex items-start justify-between gap-3 border-b border-rule px-4 py-4">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-moss uppercase">Offline syllabus</p>
            <h1 className="font-display text-3xl">TerraBot</h1>
            <p className="mt-1 text-sm text-ink/70">{knowledge.length} notes. Nothing leaves this browser.</p>
          </div>
          <button
            type="button"
            onClick={() => setDrawer(true)}
            className="inline-flex min-h-11 items-center rounded-md bg-moss px-3 text-sm font-medium text-ink"
          >
            Browse topics
          </button>
        </header>

        <div ref={threadRef} className="terra-thread space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
          {lines.map((line) => (
            <p
              key={line.id}
              className={cn(
                "max-w-[38rem] rounded-lg px-3 py-3 text-sm leading-relaxed",
                line.from === "user" ? "ml-auto bg-moss text-ink" : "border border-rule bg-paper text-ink",
              )}
            >
              <span className="mb-1 block text-xs tracking-wide uppercase opacity-70">{line.from === "user" ? "You" : "TerraBot"}</span>
              {line.text}
            </p>
          ))}
          {typing ? (
            <p className="flex w-fit items-center gap-1 rounded-lg border border-rule bg-paper px-3 py-3" aria-label="TerraBot is typing">
              <span className="terra-dot size-2 rounded-full bg-moss" />
              <span className="terra-dot size-2 rounded-full bg-moss" />
              <span className="terra-dot size-2 rounded-full bg-moss" />
            </p>
          ) : null}
        </div>

        <div className="border-t border-rule px-3 py-3">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {chips.map((chip) => (
              <button
                key={chip}
                type="button"
                disabled={typing}
                onClick={() => ask(chip)}
                className="min-h-11 shrink-0 rounded-full border border-rule bg-paper px-3 text-left text-sm text-ink disabled:opacity-50"
              >
                {chip}
              </button>
            ))}
          </div>
          <form
            className="mt-2 flex gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              ask(draft);
            }}
          >
            <label className="sr-only" htmlFor="terra-ask">
              Ask TerraBot
            </label>
            <input
              id="terra-ask"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Ask about swales, ethics, zones…"
              className="min-h-11 w-full rounded-md border border-rule bg-paper px-3 text-base text-ink"
            />
            <button
              type="submit"
              disabled={typing || !draft.trim()}
              className="inline-flex min-h-11 items-center rounded-md bg-brass px-4 text-sm font-medium text-brass-ink disabled:opacity-40"
            >
              Send
            </button>
          </form>
        </div>
      </div>

      {drawer ? (
        <div className="fixed inset-0 z-40 flex items-end justify-center bg-bg/70 md:items-center" role="presentation" onClick={() => setDrawer(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="browse-title"
            className="max-h-[85dvh] w-full max-w-lg overflow-y-auto rounded-t-lg bg-paper p-4 text-ink shadow-md md:rounded-lg"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <h2 id="browse-title" className="font-display text-2xl">
                Browse topics
              </h2>
              <button type="button" onClick={() => setDrawer(false)} className="min-h-11 px-3 text-sm">
                Close
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setPrinciplesOnly((value) => !value)}
                className={cn("min-h-11 rounded-full border px-3 text-sm", principlesOnly ? "border-moss bg-moss" : "border-rule")}
              >
                Principles
              </button>
              {["All", ...categories].map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  className={cn("min-h-11 rounded-full border px-3 text-sm", filter === category ? "border-moss bg-moss" : "border-rule")}
                >
                  {category}
                </button>
              ))}
            </div>
            <ul className="mt-4 divide-y divide-rule">
              {visible.map((entry: Entry) => (
                <li key={entry.id}>
                  <button type="button" onClick={() => ask(entry.question)} className="min-h-11 w-full py-3 text-left text-sm">
                    <span className="block text-ink">{entry.question}</span>
                    <span className="text-xs text-ink/60">{entry.category}</span>
                  </button>
                </li>
              ))}
            </ul>
            {visible.length === 0 ? <p className="py-6 text-sm">Nothing in this filter.</p> : null}
          </div>
        </div>
      ) : null}
    </Shell>
  );
}

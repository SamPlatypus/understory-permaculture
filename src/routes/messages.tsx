import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Shell, PageHead } from "@/components/shell";
import { getModule } from "@/lib/curriculum";
import { cn } from "@/lib/cn";
import { useStudy } from "@/lib/study";

export const Route = createFileRoute("/messages")({
  validateSearch: (search: Record<string, unknown>): { topic?: string } => {
    const topic = typeof search.topic === "string" && search.topic ? search.topic : undefined;
    return topic ? { topic } : {};
  },
  component: MessagesPage,
});

function MessagesPage() {
  const { topic } = Route.useSearch();
  const role = useStudy((s) => s.role);
  const threads = useStudy((s) => s.threads);
  const messages = useStudy((s) => s.messages);
  const lastRead = useStudy((s) => s.lastRead);
  const send = useStudy((s) => s.send);
  const openThread = useStudy((s) => s.openThread);
  const markRead = useStudy((s) => s.markRead);
  const [active, setActive] = useState(threads[0]?.id ?? "");
  const [body, setBody] = useState("");
  const [subject, setSubject] = useState("");
  const [composing, setComposing] = useState(false);

  useEffect(() => {
    if (!topic) return;
    const module = getModule(topic);
    if (!module) return;
    const existing = threads.find((thread) => thread.moduleId === topic);
    if (existing) {
      setActive(existing.id);
      setComposing(false);
      return;
    }
    setComposing(true);
    setSubject(`Module ${module.n}: ${module.principle}`);
  }, [topic, threads]);

  useEffect(() => {
    if (active) markRead(active);
  }, [active, markRead, role]);

  const thread = threads.find((item) => item.id === active) ?? threads[0];
  const notes = useMemo(
    () => messages.filter((note) => note.threadId === thread?.id),
    [messages, thread?.id],
  );

  return (
    <Shell>
      <PageHead
        kicker={role === "student" ? "Writing as the student" : "Answering as Rowan Hale"}
        title="Inbox"
        lede="Messages stay on this device. Switch between Student and Steward to hold both sides of the conversation. Nothing here is sent to a live class."
      />
      <div className="grid gap-4 md:grid-cols-[16rem_1fr]">
        <div>
          <button
            type="button"
            onClick={() => setComposing((value) => !value)}
            className="mb-3 inline-flex min-h-11 w-full items-center justify-center rounded-md border border-line text-sm"
          >
            New thread
          </button>
          <ul className="divide-y divide-line border-y border-line">
            {threads.map((item) => {
              const unread = messages.some(
                (note) => note.threadId === item.id && note.from !== role && note.at > (lastRead[role]?.[item.id] ?? 0),
              );
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setActive(item.id)}
                    className={cn("flex min-h-11 w-full items-center justify-between gap-2 py-3 text-left text-sm", thread?.id === item.id && "text-brass")}
                  >
                    <span>{item.subject}</span>
                    {unread ? <span className="size-2 shrink-0 rounded-full bg-brass" /> : null}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="rounded-lg border border-line">
          {composing ? (
            <form
              className="space-y-3 p-4"
              onSubmit={(event) => {
                event.preventDefault();
                if (!subject.trim() || !body.trim()) return;
                const id = openThread(subject, body, topic || undefined);
                setActive(id);
                setBody("");
                setSubject("");
                setComposing(false);
              }}
            >
              <label className="block text-sm text-muted">
                Subject
                <input
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  className="mt-1 w-full min-h-11 rounded-md border border-line bg-surface px-3 text-fg"
                />
              </label>
              <label className="block text-sm text-muted">
                Message
                <textarea
                  value={body}
                  onChange={(event) => setBody(event.target.value)}
                  rows={5}
                  className="mt-1 w-full rounded-md border border-line bg-surface p-3 text-fg"
                />
              </label>
              <button type="submit" className="inline-flex min-h-11 items-center rounded-md bg-brass px-4 text-sm font-medium text-brass-ink">
                Send
              </button>
            </form>
          ) : thread ? (
            <div className="flex min-h-80 flex-col">
              <h2 className="border-b border-line px-4 py-3 font-display text-2xl">{thread.subject}</h2>
              <ol className="flex-1 space-y-4 p-4">
                {notes.map((note) => (
                  <li key={note.id} className={cn("max-w-[40rem]", note.from === "instructor" ? "text-fg" : "ml-auto")}>
                    <p className="text-xs tracking-wide text-brass uppercase">{note.from === "instructor" ? "Rowan Hale" : "Student"}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{note.body}</p>
                  </li>
                ))}
                {notes.length === 0 ? <li className="text-sm text-faint">No messages in this thread yet.</li> : null}
              </ol>
              <form
                className="flex gap-2 border-t border-line p-3"
                onSubmit={(event) => {
                  event.preventDefault();
                  send(thread.id, body);
                  setBody("");
                }}
              >
                <label className="sr-only" htmlFor="reply">Reply</label>
                <input
                  id="reply"
                  value={body}
                  onChange={(event) => setBody(event.target.value)}
                  placeholder={role === "instructor" ? "Reply as steward" : "Write to the steward"}
                  className="min-h-11 w-full rounded-md border border-line bg-surface px-3 text-fg"
                />
                <button type="submit" className="inline-flex min-h-11 items-center rounded-md bg-brass px-4 text-sm font-medium text-brass-ink">
                  Send
                </button>
              </form>
            </div>
          ) : null}
        </div>
      </div>
    </Shell>
  );
}

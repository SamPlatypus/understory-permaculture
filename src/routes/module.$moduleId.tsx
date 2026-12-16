import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell, Track } from "@/components/shell";
import { asset } from "@/lib/asset";
import { ethicCopy, formatClock, getModule, journalMin, lessonDuration } from "@/lib/curriculum";
import { lectureDone, lectureRatio, useStudy } from "@/lib/study";

export const Route = createFileRoute("/module/$moduleId")({ component: ModulePage });

function ModulePage() {
  const { moduleId } = Route.useParams();
  const module = getModule(moduleId);
  const watched = useStudy((s) => s.watched);
  const journal = useStudy((s) => s.journals[moduleId] ?? "");
  const setJournal = useStudy((s) => s.setJournal);
  const quiz = useStudy((s) => s.quizzes[moduleId]);

  if (!module) {
    return (
      <Shell>
        <h1 className="font-display text-4xl">That module is not on the syllabus.</h1>
        <Link to="/" className="mt-4 inline-flex min-h-11 items-center text-brass">Back to the course</Link>
      </Shell>
    );
  }

  const min = journalMin(module.id);
  const passed = !!quiz && quiz.best >= 0.8;

  return (
    <Shell>
      <p className="text-xs font-medium tracking-[0.18em] text-brass uppercase">Module {String(module.n).padStart(2, "0")} · 6 hours</p>
      <h1 className="mt-2 max-w-3xl font-display text-4xl text-fg md:text-5xl">{module.principle}</h1>
      <p className="mt-2 font-display text-xl text-muted">“{module.proverb}”</p>
      <img
        src={asset(`media/${module.id}.jpg`)}
        alt=""
        className="mt-6 aspect-[3/2] w-full rounded-lg object-cover md:aspect-[2/1]"
      />
      <div className="mt-6 grid gap-8 md:grid-cols-[1.4fr_0.8fr]">
        <div>
          <p className="text-base leading-relaxed text-muted">{module.summary}</p>
          <p className="mt-4 text-sm leading-relaxed text-fg">{module.ethicNote}</p>
          <p className="mt-4 text-sm leading-relaxed text-faint">{module.mollison}</p>
          <h2 className="mt-8 font-display text-2xl">Lectures</h2>
          <ol className="mt-3 divide-y divide-line border-y border-line">
            {module.lessons.map((lesson, index) => {
              const total = lessonDuration(lesson);
              const ratio = lectureRatio(watched, lesson.id, total);
              const done = lectureDone(watched, lesson.id, total);
              return (
                <li key={lesson.id}>
                  <Link to="/watch/$moduleId/$lessonId" params={{ moduleId: module.id, lessonId: lesson.id }} className="block py-4">
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="text-fg">{index + 1}. {lesson.title}</span>
                      <span className="text-sm text-faint tabular-nums">{formatClock(total)}</span>
                    </span>
                    <span className="mt-1 block text-sm text-muted">{lesson.blurb}</span>
                    <span className="mt-3 flex items-center gap-3">
                      <span className="block w-full"><Track value={ratio} /></span>
                      <span className="text-xs text-muted">{done ? "Studied" : "Hosted"}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
          <Link to="/quiz/$moduleId" params={{ moduleId: module.id }} className="mt-4 flex items-center justify-between rounded-lg border border-line px-4 py-4">
            <span>
              <span className="block text-fg">Quiz · five questions</span>
              <span className="text-sm text-muted">Pass mark 80%. Retakes keep your best score.</span>
            </span>
            <span className="text-sm text-brass">{passed ? `Passed ${Math.round(quiz.best * 100)}%` : quiz ? `${Math.round(quiz.best * 100)}%` : "Not sat"}</span>
          </Link>
        </div>
        <aside className="space-y-6">
          <div className="rounded-lg border border-line p-4">
            <h2 className="text-sm tracking-wide text-brass uppercase">Ethics in this room</h2>
            <ul className="mt-3 space-y-3">
              {(["earth", "people", "fair"] as const).map((id) => (
                <li key={id}>
                  <p className="text-sm text-fg">{ethicCopy[id].label}</p>
                  <p className="text-sm text-muted">{ethicCopy[id].line}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm tracking-wide text-brass uppercase">PDC topics housed here</h2>
            <ul className="mt-3 space-y-2">
              {module.topics.map((topic) => (
                <li key={topic} className="text-sm text-muted">{topic}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
      <section className="mt-10">
        <h2 className="font-display text-2xl">{module.id === "m12" ? "Design record" : "Field journal"}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">{module.exercise}</p>
        <textarea
          value={journal}
          onChange={(event) => setJournal(module.id, event.target.value)}
          rows={module.id === "m12" ? 14 : 6}
          className="mt-4 w-full rounded-lg border border-line bg-surface p-4 text-base leading-relaxed text-fg outline-none focus:border-brass"
          placeholder="Write from the site you actually have."
        />
        <p className={journal.trim().length >= min ? "mt-2 text-sm text-moss" : "mt-2 text-sm text-faint"}>
          {journal.trim().length} / {min} characters for the record
        </p>
        <Link
          to="/messages"
          search={{ topic: module.id }}
          className="mt-4 inline-flex min-h-11 items-center text-sm text-brass"
        >
          Ask the steward about this module
        </Link>
      </section>
    </Shell>
  );
}

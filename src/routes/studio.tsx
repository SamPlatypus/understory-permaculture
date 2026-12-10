import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell, PageHead, Track } from "@/components/shell";
import { allLessons, formatClock, lessonDuration, modules } from "@/lib/curriculum";
import { cohort, lectureDone, requirements, useStudy } from "@/lib/study";
import { knowledge } from "@/lib/terrabot";

export const Route = createFileRoute("/studio")({ component: StudioPage });

function StudioPage() {
  const role = useStudy((s) => s.role);
  const setRole = useStudy((s) => s.setRole);
  const watched = useStudy((s) => s.watched);
  const data = useStudy((s) => s);
  const { done } = requirements(data);
  const library = allLessons();
  const yours = {
    lectures: library.filter(({ lesson }) => lectureDone(watched, lesson.id, lessonDuration(lesson))).length,
    quizzes: modules.filter((module) => (data.quizzes[module.id]?.best ?? 0) >= 0.8).length,
    journals: modules.filter((module) => (data.journals[module.id] ?? "").trim().length >= (module.id === "m12" ? 240 : 40)).length,
  };

  return (
    <Shell>
      <PageHead
        kicker="Course desk"
        title={role === "instructor" ? "Steward’s desk" : "The desk is the other chair"}
        lede="Hosted lectures, a sample cohort, and the inbox. The sample students are fixtures of this studio, so the room is readable before anyone else arrives. Your own row is live, on this device."
      />
      {role !== "instructor" ? (
        <button
          type="button"
          onClick={() => setRole("instructor")}
          className="mb-8 inline-flex min-h-11 items-center rounded-md bg-brass px-4 text-sm font-medium text-brass-ink"
        >
          Sit as steward
        </button>
      ) : null}
      <section className="grid gap-4 md:grid-cols-3">
        <Link to="/messages" className="rounded-lg border border-line p-4">
          <p className="text-sm text-muted">TerraBot, offline</p>
          <p className="mt-2 font-display text-4xl tabular-nums">{knowledge.length}</p>
        </Link>
        <div className="rounded-lg border border-line p-4">
          <p className="text-sm text-muted">Your requirements</p>
          <p className="mt-2 font-display text-4xl tabular-nums">{done}</p>
        </div>
        <div className="rounded-lg border border-line p-4">
          <p className="text-sm text-muted">Lectures in the library</p>
          <p className="mt-2 font-display text-4xl tabular-nums">{library.length}</p>
        </div>
      </section>

      <h2 className="mt-10 font-display text-3xl">Cohort</h2>
      <p className="mt-1 text-sm text-faint">Example rows are not live students.</p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[28rem] text-left text-sm">
          <thead className="text-faint">
            <tr>
              <th className="py-2 font-medium">Name</th>
              <th className="py-2 font-medium">Lectures</th>
              <th className="py-2 font-medium">Quizzes</th>
              <th className="py-2 font-medium">Journals</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-line">
              <td className="py-3 text-fg">You</td>
              <td className="tabular-nums">{yours.lectures}/36</td>
              <td className="tabular-nums">{yours.quizzes}/12</td>
              <td className="tabular-nums">{yours.journals}/12</td>
            </tr>
            {cohort.map((person) => (
              <tr key={person.name} className="border-t border-line text-muted">
                <td className="py-3">{person.name}</td>
                <td className="tabular-nums">{person.lectures}/36</td>
                <td className="tabular-nums">{person.quizzes}/12</td>
                <td className="tabular-nums">{person.journals}/12</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-10 font-display text-3xl">Hosted lectures</h2>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {library.map(({ module, lesson }) => {
          const total = lessonDuration(lesson);
          const doneLecture = lectureDone(watched, lesson.id, total);
          const ratio = Math.min(1, (watched[lesson.id] ?? 0) / total);
          return (
            <li key={lesson.id} className="grid items-center gap-3 py-3 md:grid-cols-[7rem_1fr_8rem_auto]">
              <span className="text-xs text-faint">Module {module.n}</span>
              <Link to="/watch/$moduleId/$lessonId" params={{ moduleId: module.id, lessonId: lesson.id }} className="text-fg">
                {lesson.title}
              </Link>
              <Track value={ratio} />
              <span className="text-sm text-muted tabular-nums">{doneLecture ? "Studied" : formatClock(total)}</span>
            </li>
          );
        })}
      </ul>
    </Shell>
  );
}

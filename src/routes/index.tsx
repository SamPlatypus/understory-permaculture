import { createFileRoute, Link } from "@tanstack/react-router";
import { Apple, Combine, Eye, Flower2, Hourglass, Recycle, RefreshCcw, Scale, Shapes, Spline, Sun, Trees } from "lucide-react";
import { Shell, Track } from "@/components/shell";
import { COURSE_HOURS, ethicCopy, lessonDuration, modules } from "@/lib/curriculum";
import { lectureDone, moduleLessonProgress, requirements, useStudy } from "@/lib/study";

export const Route = createFileRoute("/")({ component: Home });

const icons = [Eye, Sun, Apple, Scale, Trees, Recycle, Shapes, Combine, Hourglass, Flower2, Spline, RefreshCcw];

function Home() {
  const watched = useStudy((s) => s.watched);
  const data = useStudy((s) => s);
  const { done, total } = requirements(data);
  const next = modules
    .flatMap((module) => module.lessons.map((lesson) => ({ module, lesson })))
    .find(({ lesson }) => !lectureDone(watched, lesson.id, lessonDuration(lesson)));

  return (
    <Shell>
      <section className="grid items-end gap-8 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="text-xs font-medium tracking-[0.18em] text-brass uppercase">Permaculture design course · {COURSE_HOURS} hours</p>
          <h1 className="mt-3 font-display text-5xl leading-[1.05] text-fg md:text-6xl">The whole PDC, one principle at a time.</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Twelve modules, one for each of David Holmgren’s design principles. Inside them: the Mollison 72-hour syllabus — ethics, climate, water, soils, forests, animals, buildings, and the design you present at the end.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {next ? (
              <Link
                to="/watch/$moduleId/$lessonId"
                params={{ moduleId: next.module.id, lessonId: next.lesson.id }}
                className="inline-flex min-h-11 items-center rounded-md bg-brass px-4 text-sm font-medium text-brass-ink"
              >
                Continue · {next.lesson.title}
              </Link>
            ) : (
              <Link to="/certificate" className="inline-flex min-h-11 items-center rounded-md bg-brass px-4 text-sm font-medium text-brass-ink">
                Open your record
              </Link>
            )}
            <Link to="/standards" className="inline-flex min-h-11 items-center rounded-md border border-line px-4 text-sm">
              Check it against the standard
            </Link>
          </div>
        </div>
        <figure className="md:col-span-5">
          <img src="/media/hero.jpg" alt="Dawn over a food-forest edge with a swale holding water" className="aspect-video w-full rounded-lg object-cover" />
          <figcaption className="mt-2 text-sm text-faint">A swale at first light. Pattern first, species later.</figcaption>
        </figure>
      </section>

      <section className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
        {(
          [
            ["earth", "Care for the earth"],
            ["people", "Care for people"],
            ["fair", "Fair share"],
          ] as const
        ).map(([id, title]) => (
          <div key={id} className="bg-elev p-5">
            <h2 className="font-display text-2xl text-fg">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{ethicCopy[id].line}</p>
          </div>
        ))}
      </section>

      <section className="mt-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl">Syllabus</h2>
          <p className="mt-1 text-sm text-muted">Each module is six hours of the seventy-two: lecture, field journal, and quiz. Lectures are hosted here and run shorter than a classroom day. The journal is the rest of the contact.</p>
        </div>
        <p className="text-sm text-muted tabular-nums">{done} of {total} requirements</p>
      </section>
      <div className="mt-3">
        <Track value={total ? done / total : 0} />
      </div>

      <ol className="mt-6 divide-y divide-line border-y border-line">
        {modules.map((module) => {
          const Icon = icons[module.n - 1];
          const progress = moduleLessonProgress({ watched }, module.id);
          return (
            <li key={module.id}>
              <Link to="/module/$moduleId" params={{ moduleId: module.id }} className="grid grid-cols-[auto_1fr] gap-4 py-4 md:grid-cols-[4rem_1.5rem_1fr_auto] md:items-center">
                <span className="font-display text-2xl text-brass tabular-nums">{String(module.n).padStart(2, "0")}</span>
                <Icon className="mt-1 hidden text-muted md:block" size={18} aria-hidden />
                <span>
                  <span className="block text-lg text-fg">{module.principle}</span>
                  <span className="mt-1 block text-sm text-muted">{module.proverb}</span>
                  <span className="mt-3 block md:hidden">
                    <Track value={progress} />
                  </span>
                </span>
                <span className="hidden w-36 md:block">
                  <Track value={progress} />
                </span>
              </Link>
            </li>
          );
        })}
      </ol>

      <section className="mt-10 grid gap-6 rounded-lg border border-line bg-elev p-5 md:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl">What you finish with</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Study every lecture, pass each quiz at 80%, and write the field notes — including a real design record in module 12. The certificate is a completion record for this program. It is aligned to the public PDC syllabus. It is not a certificate signed by a diploma-holding teacher.
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl">A steward on the other side</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Messages stay on this device. Write as the student, then switch to Steward and answer as Rowan Hale. The desk shows a sample cohort so the studio is not an empty room. Those names are examples, not live enrolments.
          </p>
          <Link to="/messages" className="mt-4 inline-flex min-h-11 items-center text-sm text-brass">
            Open the inbox
          </Link>
        </div>
      </section>
    </Shell>
  );
}

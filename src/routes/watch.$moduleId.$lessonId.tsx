import { createFileRoute, Link } from "@tanstack/react-router";
import { LecturePlayer } from "@/components/player";
import { Shell } from "@/components/shell";
import { asset } from "@/lib/asset";
import { ethicCopy, getLesson, nextLesson } from "@/lib/curriculum";

export const Route = createFileRoute("/watch/$moduleId/$lessonId")({ component: WatchPage });

function WatchPage() {
  const { moduleId, lessonId } = Route.useParams();
  const found = getLesson(moduleId, lessonId);

  if (!found) {
    return (
      <Shell>
        <h1 className="font-display text-4xl">That lecture is not in the library.</h1>
        <Link to="/" className="mt-4 inline-flex min-h-11 items-center text-brass">Back to the course</Link>
      </Shell>
    );
  }

  const { module, lesson } = found;
  const next = nextLesson(module.id, lesson.id);

  return (
    <Shell>
      <p className="text-sm text-muted">
        <Link to="/module/$moduleId" params={{ moduleId: module.id }} className="text-brass">
          Module {module.n} · {module.principle}
        </Link>
      </p>
      <h1 className="mt-2 max-w-3xl font-display text-4xl">{lesson.title}</h1>
      <p className="mt-2 max-w-2xl text-muted">{lesson.blurb}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {lesson.ethics.map((id) => (
          <span key={id} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
            {ethicCopy[id].label}
          </span>
        ))}
      </div>
      <div className="mt-6">
        <LecturePlayer
          lesson={lesson}
          image={asset(`media/${module.id}.jpg`)}
          imageAlt={`Still for ${module.principle}`}
        />
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        {next?.kind === "lesson" ? (
          <Link
            to="/watch/$moduleId/$lessonId"
            params={{ moduleId: next.moduleId, lessonId: next.lessonId }}
            className="inline-flex min-h-11 items-center rounded-md bg-brass px-4 text-sm font-medium text-brass-ink"
          >
            Next lecture · {next.title}
          </Link>
        ) : (
          <Link
            to="/quiz/$moduleId"
            params={{ moduleId: module.id }}
            className="inline-flex min-h-11 items-center rounded-md bg-brass px-4 text-sm font-medium text-brass-ink"
          >
            Sit the module quiz
          </Link>
        )}
      </div>
    </Shell>
  );
}

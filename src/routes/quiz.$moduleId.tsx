import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Shell } from "@/components/shell";
import { getModule, modules, PASS_RATIO } from "@/lib/curriculum";
import { cn } from "@/lib/cn";
import { useStudy } from "@/lib/study";

export const Route = createFileRoute("/quiz/$moduleId")({ component: QuizPage });

function QuizPage() {
  const { moduleId } = Route.useParams();
  const module = getModule(moduleId);
  const saveQuiz = useStudy((s) => s.saveQuiz);
  const prior = useStudy((s) => s.quizzes[moduleId]);
  const [answers, setAnswers] = useState<number[]>(() => module?.quiz.map(() => -1) ?? []);
  const [submitted, setSubmitted] = useState(false);

  if (!module) {
    return (
      <Shell>
        <h1 className="font-display text-4xl">No quiz under that name.</h1>
        <Link to="/" className="mt-4 inline-flex min-h-11 items-center text-brass">Back to the course</Link>
      </Shell>
    );
  }

  const score = module.quiz.reduce((sum, question, index) => sum + (answers[index] === question.a ? 1 : 0), 0) / module.quiz.length;
  const complete = answers.every((answer) => answer >= 0);
  const next = modules.find((item) => item.n === module.n + 1);

  return (
    <Shell>
      <p className="text-sm text-muted">
        <Link to="/module/$moduleId" params={{ moduleId: module.id }} className="text-brass">
          Module {module.n}
        </Link>
      </p>
      <h1 className="mt-2 font-display text-4xl">Quiz · {module.principle}</h1>
      <p className="mt-2 max-w-2xl text-muted">
        Five questions against the lecture and the public PDC standard. Pass mark {Math.round(PASS_RATIO * 100)}%.
        {prior ? ` Best so far: ${Math.round(prior.best * 100)}% from ${prior.attempts} sitting${prior.attempts === 1 ? "" : "s"}.` : ""}
      </p>
      <ol className="mt-8 space-y-8">
        {module.quiz.map((question, index) => (
          <li key={question.q}>
            <fieldset>
              <legend className="text-lg text-fg">{index + 1}. {question.q}</legend>
              <div className="mt-3 space-y-2">
                {question.choices.map((choice, choiceIndex) => {
                  const selected = answers[index] === choiceIndex;
                  const show = submitted;
                  const correct = choiceIndex === question.a;
                  return (
                    <label
                      key={choice}
                      className={cn(
                        "flex min-h-11 cursor-pointer items-start gap-3 rounded-md border px-3 py-3 text-sm",
                        selected ? "border-brass bg-surface" : "border-line",
                        show && correct && "border-moss",
                        show && selected && !correct && "border-faint",
                      )}
                    >
                      <input
                        type="radio"
                        name={`q-${index}`}
                        className="mt-1"
                        checked={selected}
                        onChange={() => {
                          setSubmitted(false);
                          setAnswers((current) => current.map((value, i) => (i === index ? choiceIndex : value)));
                        }}
                      />
                      <span>{choice}</span>
                    </label>
                  );
                })}
              </div>
              {submitted ? <p className="mt-3 text-sm leading-relaxed text-muted">{question.why}</p> : null}
            </fieldset>
          </li>
        ))}
      </ol>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={!complete}
          onClick={() => {
            setSubmitted(true);
            saveQuiz(module.id, answers, score);
          }}
          className="inline-flex min-h-11 items-center rounded-md bg-brass px-4 text-sm font-medium text-brass-ink disabled:opacity-40"
        >
          Mark this sitting
        </button>
        {submitted ? (
          <p className="text-sm text-fg">
            {Math.round(score * 100)}% · {score >= PASS_RATIO ? "Pass" : "Not yet — the notes above say why"}
          </p>
        ) : null}
      </div>
      {submitted && score >= PASS_RATIO && next ? (
        <Link to="/module/$moduleId" params={{ moduleId: next.id }} className="mt-6 inline-flex min-h-11 items-center text-brass">
          Next module · {next.principle}
        </Link>
      ) : null}
      {submitted && score >= PASS_RATIO && !next ? (
        <Link to="/certificate" className="mt-6 inline-flex min-h-11 items-center text-brass">
          Review your record
        </Link>
      ) : null}
    </Shell>
  );
}

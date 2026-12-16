import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell, PageHead } from "@/components/shell";
import { modules, PASS_RATIO } from "@/lib/curriculum";
import { readyForCertificate, requirements, useStudy } from "@/lib/study";

export const Route = createFileRoute("/certificate")({ component: CertificatePage });

function CertificatePage() {
  const name = useStudy((s) => s.name);
  const setName = useStudy((s) => s.setName);
  const issuedAt = useStudy((s) => s.issuedAt);
  const issue = useStudy((s) => s.issue);
  const data = useStudy((s) => s);
  const { items, done, total } = requirements(data);
  const ready = readyForCertificate(data);
  const missing = items.filter((item) => !item.ok).slice(0, 8);
  const issued = issuedAt ? new Date(issuedAt) : null;

  return (
    <Shell>
      <div className="no-print">
        <PageHead
          kicker="Completion record"
          title="The certificate"
          lede="It is issued when every lecture is studied, every quiz is at 80% or better, and every journal — including the module 12 design record — is written. It documents this course. It does not impersonate a teacher-awarded PDC."
        />
        <div className="mb-8 max-w-xl">
          <label className="block text-sm text-muted">
            Name on the record
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-1 w-full min-h-11 rounded-md border border-line bg-surface px-3 text-fg"
              placeholder="Your name"
            />
          </label>
          <p className="mt-3 text-sm text-muted tabular-nums">{done} of {total} requirements met</p>
          {!ready ? (
            <ul className="mt-4 space-y-2">
              {missing.map((item) => (
                <li key={item.id}>
                  <Link to={item.href} className="text-sm text-brass">{item.label}</Link>
                </li>
              ))}
              {items.filter((item) => !item.ok).length > missing.length ? (
                <li className="text-sm text-faint">And {items.filter((item) => !item.ok).length - missing.length} more.</li>
              ) : null}
            </ul>
          ) : (
            <button
              type="button"
              onClick={() => issue()}
              className="mt-4 inline-flex min-h-11 items-center rounded-md bg-brass px-4 text-sm font-medium text-brass-ink"
            >
              {issued ? "Record issued" : "Issue the record"}
            </button>
          )}
          {issued ? (
            <button type="button" onClick={() => window.print()} className="ml-3 inline-flex min-h-11 items-center text-sm text-brass">
              Print
            </button>
          ) : null}
        </div>
      </div>

      <article className="cert-sheet mx-auto max-w-3xl rounded-md bg-paper px-6 py-10 text-ink shadow-none md:px-12">
        <p className="text-center text-xs tracking-[0.22em] text-brass-ink uppercase">Understory</p>
        <h2 className="mt-4 text-center font-display text-4xl text-ink md:text-5xl">Certificate of completion</h2>
        <p className="mt-6 text-center text-sm text-ink/80">This records that</p>
        <p className="mt-2 text-center font-display text-3xl text-ink">{name.trim() || "Student name"}</p>
        <p className="mx-auto mt-4 max-w-xl text-center text-sm leading-relaxed text-ink/80">
          has completed the Understory study program: twelve modules covering David Holmgren’s design principles and the public 72-hour Permaculture Design Certificate syllabus, including ethics, quizzes at {Math.round(PASS_RATIO * 100)}%, and a written design record.
        </p>
        <p className="mt-6 text-center text-sm text-ink/70">
          {issued ? issued.toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" }) : "Not yet issued"}
          {issued ? ` · US-${String(issuedAt).slice(-6)}` : ""}
        </p>
        <div className="mt-8 grid gap-4 border-t border-rule pt-6 sm:grid-cols-2">
          {modules.map((module) => {
            const quiz = data.quizzes[module.id];
            return (
              <p key={module.id} className="flex justify-between gap-3 text-xs text-ink/80">
                <span>{String(module.n).padStart(2, "0")} {module.principle}</span>
                <span className="tabular-nums">{quiz ? `${Math.round(quiz.best * 100)}%` : "—"}</span>
              </p>
            );
          })}
        </div>
        <p className="mt-8 text-center font-display text-lg text-ink">Rowan Hale, course steward</p>
        <p className="mx-auto mt-4 max-w-lg text-center text-xs leading-relaxed text-ink/70">
          This is a study completion record. It is not an accredited Permaculture Design Certificate. An internationally recognised PDC is awarded by a diploma-holding teacher after at least 72 hours of contact and a reviewed design.
        </p>
      </article>
    </Shell>
  );
}

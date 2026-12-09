import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell, PageHead } from "@/components/shell";
import { getModule, standardSources, standards } from "@/lib/curriculum";

export const Route = createFileRoute("/standards")({ component: StandardsPage });

function StandardsPage() {
  const groups = [...new Set(standards.map((row) => row.group))];
  return (
    <Shell>
      <PageHead
        kicker="Syllabus check"
        title="Checked against the 72-hour standard"
        lede="Every topic below is taught in at least one module. The sources are the public ones a careful PDC still answers to. This page is the audit, not a claim that a self-paced study replaces a teacher."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {standardSources.map((source) => (
          <article key={source.name} className="rounded-lg border border-line p-4">
            <h2 className="font-display text-xl">{source.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{source.detail}</p>
          </article>
        ))}
      </div>
      <p className="mt-8 text-sm text-moss">{standards.length} syllabus topics, each housed in the course.</p>
      {groups.map((group) => (
        <section key={group} className="mt-8">
          <h2 className="font-display text-2xl">{group}</h2>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {standards
              .filter((row) => row.group === group)
              .map((row) => (
                <li key={row.topic} className="grid gap-2 py-3 md:grid-cols-[1.4fr_0.8fr]">
                  <div>
                    <p className="text-sm text-fg">{row.topic}</p>
                    <p className="text-xs text-faint">{row.source}</p>
                  </div>
                  <p className="text-sm text-muted">
                    {row.modules.map((id, index) => {
                      const module = getModule(id);
                      if (!module) return null;
                      return (
                        <span key={id}>
                          {index > 0 ? ", " : ""}
                          <Link to="/module/$moduleId" params={{ moduleId: id }} className="text-brass">
                            {module.n}. {module.principle}
                          </Link>
                        </span>
                      );
                    })}
                  </p>
                </li>
              ))}
          </ul>
        </section>
      ))}
      <section className="mt-10 max-w-3xl">
        <h2 className="font-display text-2xl">What was deliberately not claimed</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          A live PDC is 72 hours with a teacher, in a climate you can walk, ending in a design someone qualified can pull apart. Understory covers that topic list — introduction through invisible structures and the design record — and says so in public. The ethics are woven through every module, not parked in a preface: earth care, people care, and fair share, with Mollison’s older wording and PINA’s “limits aware” taught beside Holmgren’s phrase. Sanitation is taught as a design problem of containment, time, and law, without a backyard construction recipe. Fire guidance is deferred to the local authority. The certificate repeats the limit on what you may call yourself.
        </p>
      </section>
    </Shell>
  );
}

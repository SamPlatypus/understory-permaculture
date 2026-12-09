import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as standards, d as getModule, n as PageHead, r as Shell, x as standardSources } from "./shell-B-cF4zfq.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/standards-DCZ4iZUT.js
var import_jsx_runtime = require_jsx_runtime();
function StandardsPage() {
	const groups = [...new Set(standards.map((row) => row.group))];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
			kicker: "Syllabus check",
			title: "Checked against the 72-hour standard",
			lede: "Every topic below is taught in at least one module. The sources are the public ones a careful PDC still answers to. This page is the audit, not a claim that a self-paced study replaces a teacher."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-4 md:grid-cols-2",
			children: standardSources.map((source) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-lg border border-line p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl",
					children: source.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm leading-relaxed text-muted",
					children: source.detail
				})]
			}, source.name))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-8 text-sm text-moss",
			children: [standards.length, " syllabus topics, each housed in the course."]
		}),
		groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: group
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 divide-y divide-line border-y border-line",
				children: standards.filter((row) => row.group === group).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "grid gap-2 py-3 md:grid-cols-[1.4fr_0.8fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-fg",
						children: row.topic
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-faint",
						children: row.source
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: row.modules.map((id, index) => {
							const module = getModule(id);
							if (!module) return null;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [index > 0 ? ", " : "", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/module/$moduleId",
								params: { moduleId: id },
								className: "text-brass",
								children: [
									module.n,
									". ",
									module.principle
								]
							})] }, id);
						})
					})]
				}, row.topic))
			})]
		}, group)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-10 max-w-3xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "What was deliberately not claimed"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm leading-relaxed text-muted",
				children: "A live PDC is 72 hours with a teacher, in a climate you can walk, ending in a design someone qualified can pull apart. Understory covers that topic list — introduction through invisible structures and the design record — and says so in public. The ethics are woven through every module, not parked in a preface: earth care, people care, and fair share, with Mollison’s older wording and PINA’s “limits aware” taught beside Holmgren’s phrase. Sanitation is taught as a design problem of containment, time, and law, without a backyard construction recipe. Fire guidance is deferred to the local authority. The certificate repeats the limit on what you may call yourself."
			})]
		})
	] });
}
//#endregion
export { StandardsPage as component };

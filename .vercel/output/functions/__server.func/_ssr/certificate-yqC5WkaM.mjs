import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as modules, b as requirements, n as PageHead, r as Shell, t as PASS_RATIO, w as useStudy, y as readyForCertificate } from "./shell-B-cF4zfq.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/certificate-yqC5WkaM.js
var import_jsx_runtime = require_jsx_runtime();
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "no-print",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
			kicker: "Completion record",
			title: "The certificate",
			lede: "It is issued when every lecture is studied, every quiz is at 80% or better, and every journal — including the module 12 design record — is written. It documents this course. It does not impersonate a teacher-awarded PDC."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-8 max-w-xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm text-muted",
					children: ["Name on the record", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: name,
						onChange: (event) => setName(event.target.value),
						className: "mt-1 w-full min-h-11 rounded-md border border-line bg-surface px-3 text-fg",
						placeholder: "Your name"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-muted tabular-nums",
					children: [
						done,
						" of ",
						total,
						" requirements met"
					]
				}),
				!ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-4 space-y-2",
					children: [missing.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: item.href,
						className: "text-sm text-brass",
						children: item.label
					}) }, item.id)), items.filter((item) => !item.ok).length > missing.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "text-sm text-faint",
						children: [
							"And ",
							items.filter((item) => !item.ok).length - missing.length,
							" more."
						]
					}) : null]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => issue(),
					className: "mt-4 inline-flex min-h-11 items-center rounded-md bg-brass px-4 text-sm font-medium text-brass-ink",
					children: issued ? "Record issued" : "Issue the record"
				}),
				issued ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => window.print(),
					className: "ml-3 inline-flex min-h-11 items-center text-sm text-brass",
					children: "Print"
				}) : null
			]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "cert-sheet mx-auto max-w-3xl rounded-md bg-paper px-6 py-10 text-ink shadow-none md:px-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-center text-xs tracking-[0.22em] text-brass-ink uppercase",
				children: "Understory"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-4 text-center font-display text-4xl text-ink md:text-5xl",
				children: "Certificate of completion"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-center text-sm text-ink/80",
				children: "This records that"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-center font-display text-3xl text-ink",
				children: name.trim() || "Student name"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mx-auto mt-4 max-w-xl text-center text-sm leading-relaxed text-ink/80",
				children: [
					"has completed the Understory study program: twelve modules covering David Holmgren’s design principles and the public 72-hour Permaculture Design Certificate syllabus, including ethics, quizzes at ",
					Math.round(PASS_RATIO * 100),
					"%, and a written design record."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-6 text-center text-sm text-ink/70",
				children: [issued ? issued.toLocaleDateString(void 0, {
					day: "numeric",
					month: "long",
					year: "numeric"
				}) : "Not yet issued", issued ? ` · US-${String(issuedAt).slice(-6)}` : ""]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid gap-4 border-t border-rule pt-6 sm:grid-cols-2",
				children: modules.map((module) => {
					const quiz = data.quizzes[module.id];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex justify-between gap-3 text-xs text-ink/80",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							String(module.n).padStart(2, "0"),
							" ",
							module.principle
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular-nums",
							children: quiz ? `${Math.round(quiz.best * 100)}%` : "—"
						})]
					}, module.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-8 text-center font-display text-lg text-ink",
				children: "Rowan Hale, course steward"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mx-auto mt-4 max-w-lg text-center text-xs leading-relaxed text-ink/70",
				children: "This is a study completion record. It is not an accredited Permaculture Design Certificate. An internationally recognised PDC is awarded by a diploma-holding teacher after at least 72 hours of contact and a reviewed design."
			})
		]
	})] });
}
//#endregion
export { CertificatePage as component };

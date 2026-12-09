import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as ethicCopy, d as getModule, f as journalMin, h as lessonDuration, i as Track, l as formatClock, m as lectureRatio, p as lectureDone, r as Shell, w as useStudy } from "./shell-B-cF4zfq.mjs";
import { i as Route$2 } from "./router-DDPsx6bh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/module._moduleId-Bnm-Rtoi.js
var import_jsx_runtime = require_jsx_runtime();
function ModulePage() {
	const { moduleId } = Route$2.useParams();
	const module = getModule(moduleId);
	const watched = useStudy((s) => s.watched);
	const journal = useStudy((s) => s.journals[moduleId] ?? "");
	const setJournal = useStudy((s) => s.setJournal);
	const quiz = useStudy((s) => s.quizzes[moduleId]);
	if (!module) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
		className: "font-display text-4xl",
		children: "That module is not on the syllabus."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/",
		className: "mt-4 inline-flex min-h-11 items-center text-brass",
		children: "Back to the course"
	})] });
	const min = journalMin(module.id);
	const passed = !!quiz && quiz.best >= .8;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-xs font-medium tracking-[0.18em] text-brass uppercase",
			children: [
				"Module ",
				String(module.n).padStart(2, "0"),
				" · 6 hours"
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 max-w-3xl font-display text-4xl text-fg md:text-5xl",
			children: module.principle
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-2 font-display text-xl text-muted",
			children: [
				"“",
				module.proverb,
				"”"
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: `/media/${module.id}.jpg`,
			alt: "",
			className: "mt-6 aspect-[3/2] w-full rounded-lg object-cover md:aspect-[2/1]"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-8 md:grid-cols-[1.4fr_0.8fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-base leading-relaxed text-muted",
					children: module.summary
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm leading-relaxed text-fg",
					children: module.ethicNote
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm leading-relaxed text-faint",
					children: module.mollison
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-8 font-display text-2xl",
					children: "Lectures"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-3 divide-y divide-line border-y border-line",
					children: module.lessons.map((lesson, index) => {
						const total = lessonDuration(lesson);
						const ratio = lectureRatio(watched, lesson.id, total);
						const done = lectureDone(watched, lesson.id, total);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/watch/$moduleId/$lessonId",
							params: {
								moduleId: module.id,
								lessonId: lesson.id
							},
							className: "block py-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-baseline justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-fg",
										children: [
											index + 1,
											". ",
											lesson.title
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm text-faint tabular-nums",
										children: formatClock(total)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-sm text-muted",
									children: lesson.blurb
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "mt-3 flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block w-full",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Track, { value: ratio })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-muted",
										children: done ? "Studied" : "Hosted"
									})]
								})
							]
						}) }, lesson.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/quiz/$moduleId",
					params: { moduleId: module.id },
					className: "mt-4 flex items-center justify-between rounded-lg border border-line px-4 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-fg",
						children: "Quiz · five questions"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-muted",
						children: "Pass mark 80%. Retakes keep your best score."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-brass",
						children: passed ? `Passed ${Math.round(quiz.best * 100)}%` : quiz ? `${Math.round(quiz.best * 100)}%` : "Not sat"
					})]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg border border-line p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm tracking-wide text-brass uppercase",
						children: "Ethics in this room"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 space-y-3",
						children: [
							"earth",
							"people",
							"fair"
						].map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-fg",
							children: ethicCopy[id].label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: ethicCopy[id].line
						})] }, id))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm tracking-wide text-brass uppercase",
					children: "PDC topics housed here"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 space-y-2",
					children: module.topics.map((topic) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "text-sm text-muted",
						children: topic
					}, topic))
				})] })]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl",
					children: module.id === "m12" ? "Design record" : "Field journal"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-3xl text-sm leading-relaxed text-muted",
					children: module.exercise
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					value: journal,
					onChange: (event) => setJournal(module.id, event.target.value),
					rows: module.id === "m12" ? 14 : 6,
					className: "mt-4 w-full rounded-lg border border-line bg-surface p-4 text-base leading-relaxed text-fg outline-none focus:border-brass",
					placeholder: "Write from the site you actually have."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: journal.trim().length >= min ? "mt-2 text-sm text-moss" : "mt-2 text-sm text-faint",
					children: [
						journal.trim().length,
						" / ",
						min,
						" characters for the record"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/messages",
					search: { topic: module.id },
					className: "mt-4 inline-flex min-h-11 items-center text-sm text-brass",
					children: "Ask the steward about this module"
				})
			]
		})
	] });
}
//#endregion
export { ModulePage as component };

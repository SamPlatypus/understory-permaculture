import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as unreadCount, _ as modules, a as allLessons, b as requirements, h as lessonDuration, i as Track, l as formatClock, n as PageHead, p as lectureDone, r as Shell, s as cohort, w as useStudy } from "./shell-B-cF4zfq.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/studio-pGqevhXE.js
var import_jsx_runtime = require_jsx_runtime();
function StudioPage() {
	const role = useStudy((s) => s.role);
	const setRole = useStudy((s) => s.setRole);
	const watched = useStudy((s) => s.watched);
	const data = useStudy((s) => s);
	const { done } = requirements(data);
	const unread = unreadCount(data);
	const library = allLessons();
	const yours = {
		lectures: library.filter(({ lesson }) => lectureDone(watched, lesson.id, lessonDuration(lesson))).length,
		quizzes: modules.filter((module) => (data.quizzes[module.id]?.best ?? 0) >= .8).length,
		journals: modules.filter((module) => (data.journals[module.id] ?? "").trim().length >= (module.id === "m12" ? 240 : 40)).length
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
			kicker: "Course desk",
			title: role === "instructor" ? "Steward’s desk" : "The desk is the other chair",
			lede: "Hosted lectures, a sample cohort, and the inbox. The sample students are fixtures of this studio, so the room is readable before anyone else arrives. Your own row is live, on this device."
		}),
		role !== "instructor" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: () => setRole("instructor"),
			className: "mb-8 inline-flex min-h-11 items-center rounded-md bg-brass px-4 text-sm font-medium text-brass-ink",
			children: "Sit as steward"
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "grid gap-4 md:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/messages",
					className: "rounded-lg border border-line p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Unread for you"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-display text-4xl tabular-nums",
						children: unread
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg border border-line p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Your requirements"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-display text-4xl tabular-nums",
						children: done
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg border border-line p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Lectures in the library"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-display text-4xl tabular-nums",
						children: library.length
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-10 font-display text-3xl",
			children: "Cohort"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-faint",
			children: "Example rows are not live students."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full min-w-[28rem] text-left text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "text-faint",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-2 font-medium",
							children: "Name"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-2 font-medium",
							children: "Lectures"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-2 font-medium",
							children: "Quizzes"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-2 font-medium",
							children: "Journals"
						})
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-t border-line",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "py-3 text-fg",
							children: "You"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "tabular-nums",
							children: [yours.lectures, "/36"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "tabular-nums",
							children: [yours.quizzes, "/12"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "tabular-nums",
							children: [yours.journals, "/12"]
						})
					]
				}), cohort.map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-t border-line text-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "py-3",
							children: person.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "tabular-nums",
							children: [person.lectures, "/36"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "tabular-nums",
							children: [person.quizzes, "/12"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "tabular-nums",
							children: [person.journals, "/12"]
						})
					]
				}, person.name))] })]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-10 font-display text-3xl",
			children: "Hosted lectures"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 divide-y divide-line border-y border-line",
			children: library.map(({ module, lesson }) => {
				const total = lessonDuration(lesson);
				const doneLecture = lectureDone(watched, lesson.id, total);
				const ratio = Math.min(1, (watched[lesson.id] ?? 0) / total);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "grid items-center gap-3 py-3 md:grid-cols-[7rem_1fr_8rem_auto]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-faint",
							children: ["Module ", module.n]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/watch/$moduleId/$lessonId",
							params: {
								moduleId: module.id,
								lessonId: lesson.id
							},
							className: "text-fg",
							children: lesson.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Track, { value: ratio }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-muted tabular-nums",
							children: doneLecture ? "Studied" : formatClock(total)
						})
					]
				}, lesson.id);
			})
		})
	] });
}
//#endregion
export { StudioPage as component };

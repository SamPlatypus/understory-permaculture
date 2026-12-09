import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as Combine, a as Shapes, b as Apple, c as RefreshCcw, h as Eye, i as Spline, l as Recycle, m as Flower2, n as Trees, p as Hourglass, r as Sun, s as Scale } from "../_libs/lucide-react.mjs";
import { _ as modules, b as requirements, c as ethicCopy, g as moduleLessonProgress, h as lessonDuration, i as Track, p as lectureDone, r as Shell, w as useStudy } from "./shell-B-cF4zfq.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BH6x0OUF.js
var import_jsx_runtime = require_jsx_runtime();
var icons = [
	Eye,
	Sun,
	Apple,
	Scale,
	Trees,
	Recycle,
	Shapes,
	Combine,
	Hourglass,
	Flower2,
	Spline,
	RefreshCcw
];
function Home() {
	const watched = useStudy((s) => s.watched);
	const data = useStudy((s) => s);
	const { done, total } = requirements(data);
	const next = modules.flatMap((module) => module.lessons.map((lesson) => ({
		module,
		lesson
	}))).find(({ lesson }) => !lectureDone(watched, lesson.id, lessonDuration(lesson)));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "grid items-end gap-8 md:grid-cols-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "md:col-span-7",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-medium tracking-[0.18em] text-brass uppercase",
						children: [
							"Permaculture design course · ",
							72,
							" hours"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 font-display text-5xl leading-[1.05] text-fg md:text-6xl",
						children: "The whole PDC, one principle at a time."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-xl text-lg leading-relaxed text-muted",
						children: "Twelve modules, one for each of David Holmgren’s design principles. Inside them: the Mollison 72-hour syllabus — ethics, climate, water, soils, forests, animals, buildings, and the design you present at the end."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex flex-wrap gap-3",
						children: [next ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/watch/$moduleId/$lessonId",
							params: {
								moduleId: next.module.id,
								lessonId: next.lesson.id
							},
							className: "inline-flex min-h-11 items-center rounded-md bg-brass px-4 text-sm font-medium text-brass-ink",
							children: ["Continue · ", next.lesson.title]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/certificate",
							className: "inline-flex min-h-11 items-center rounded-md bg-brass px-4 text-sm font-medium text-brass-ink",
							children: "Open your record"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/standards",
							className: "inline-flex min-h-11 items-center rounded-md border border-line px-4 text-sm",
							children: "Check it against the standard"
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
				className: "md:col-span-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/media/hero.jpg",
					alt: "Dawn over a food-forest edge with a swale holding water",
					className: "aspect-video w-full rounded-lg object-cover"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
					className: "mt-2 text-sm text-faint",
					children: "A swale at first light. Pattern first, species later."
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3",
			children: [
				["earth", "Care for the earth"],
				["people", "Care for people"],
				["fair", "Fair share"]
			].map(([id, title]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-elev p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl text-fg",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm leading-relaxed text-muted",
					children: ethicCopy[id].line
				})]
			}, id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-10 flex flex-wrap items-end justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl",
				children: "Syllabus"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "Each module is six hours of the seventy-two: lecture, field journal, and quiz. Lectures are hosted here and run shorter than a classroom day. The journal is the rest of the contact."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted tabular-nums",
				children: [
					done,
					" of ",
					total,
					" requirements"
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Track, { value: total ? done / total : 0 })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "mt-6 divide-y divide-line border-y border-line",
			children: modules.map((module) => {
				const Icon = icons[module.n - 1];
				const progress = moduleLessonProgress({ watched }, module.id);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/module/$moduleId",
					params: { moduleId: module.id },
					className: "grid grid-cols-[auto_1fr] gap-4 py-4 md:grid-cols-[4rem_1.5rem_1fr_auto] md:items-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-2xl text-brass tabular-nums",
							children: String(module.n).padStart(2, "0")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							className: "mt-1 hidden text-muted md:block",
							size: 18,
							"aria-hidden": true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-lg text-fg",
								children: module.principle
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-sm text-muted",
								children: module.proverb
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-3 block md:hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Track, { value: progress })
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden w-36 md:block",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Track, { value: progress })
						})
					]
				}) }, module.id);
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-10 grid gap-6 rounded-lg border border-line bg-elev p-5 md:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "What you finish with"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm leading-relaxed text-muted",
				children: "Study every lecture, pass each quiz at 80%, and write the field notes — including a real design record in module 12. The certificate is a completion record for this program. It is aligned to the public PDC syllabus. It is not a certificate signed by a diploma-holding teacher."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl",
					children: "A steward on the other side"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm leading-relaxed text-muted",
					children: "Messages stay on this device. Write as the student, then switch to Steward and answer as Rowan Hale. The desk shows a sample cohort so the studio is not an empty room. Those names are examples, not live enrolments."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/messages",
					className: "mt-4 inline-flex min-h-11 items-center text-sm text-brass",
					children: "Open the inbox"
				})
			] })]
		})
	] });
}
//#endregion
export { Home as component };

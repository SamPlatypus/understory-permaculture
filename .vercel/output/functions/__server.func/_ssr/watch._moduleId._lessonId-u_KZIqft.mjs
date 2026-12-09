import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as Pause, u as Play, v as Captions } from "../_libs/lucide-react.mjs";
import { c as ethicCopy, h as lessonDuration, l as formatClock, o as cn, r as Shell, u as getLesson, v as nextLesson, w as useStudy } from "./shell-B-cF4zfq.mjs";
import { n as Route } from "./router-DDPsx6bh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/watch._moduleId._lessonId-u_KZIqft.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var speeds = [
	1,
	1.25,
	1.5,
	1.75
];
function LecturePlayer({ lesson, image, imageAlt }) {
	const total = lessonDuration(lesson);
	const saved = useStudy((s) => s.watched[lesson.id] ?? 0);
	const markWatched = useStudy((s) => s.markWatched);
	const [time, setTime] = (0, import_react.useState)(Math.min(saved, total));
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [speed, setSpeed] = (0, import_react.useState)(1);
	const [captions, setCaptions] = (0, import_react.useState)(true);
	const [reduced, setReduced] = (0, import_react.useState)(false);
	const timeRef = (0, import_react.useRef)(time);
	const barRef = (0, import_react.useRef)(null);
	timeRef.current = time;
	const starts = (0, import_react.useMemo)(() => {
		let cursor = 0;
		return lesson.scenes.map((scene) => {
			const start = cursor;
			cursor += scene.seconds;
			return start;
		});
	}, [lesson]);
	const sceneIndex = Math.min(lesson.scenes.length - 1, starts.findIndex((start, i) => time < start + lesson.scenes[i].seconds) === -1 ? lesson.scenes.length - 1 : starts.findIndex((start, i) => time < start + lesson.scenes[i].seconds));
	const scene = lesson.scenes[Math.max(0, sceneIndex)];
	const sceneStart = starts[Math.max(0, sceneIndex)] ?? 0;
	const sceneP = scene.seconds ? Math.min(1, (time - sceneStart) / scene.seconds) : 0;
	(0, import_react.useEffect)(() => {
		const media = window.matchMedia("(prefers-reduced-motion: reduce)");
		const apply = () => setReduced(media.matches);
		apply();
		media.addEventListener("change", apply);
		return () => media.removeEventListener("change", apply);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!playing) return;
		let frame = 0;
		let last = performance.now();
		const tick = (now) => {
			const dt = (now - last) / 1e3 * speed;
			last = now;
			setTime((current) => {
				const next = Math.min(total, current + dt);
				if (next >= total) setPlaying(false);
				return next;
			});
			frame = requestAnimationFrame(tick);
		};
		frame = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frame);
	}, [
		playing,
		speed,
		total
	]);
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => markWatched(lesson.id, timeRef.current), 1500);
		return () => {
			window.clearInterval(id);
			markWatched(lesson.id, timeRef.current);
		};
	}, [lesson.id, markWatched]);
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
			const tag = event.target?.tagName;
			if (tag === "INPUT" || tag === "TEXTAREA") return;
			if (event.key === " ") {
				event.preventDefault();
				setPlaying((p) => !p);
			} else if (event.key === "ArrowRight") setTime((t) => Math.min(total, t + 10));
			else if (event.key === "ArrowLeft") setTime((t) => Math.max(0, t - 10));
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [total]);
	const seek = (clientX) => {
		const rect = barRef.current?.getBoundingClientRect();
		if (!rect) return;
		const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
		setTime(ratio * total);
	};
	const studied = Math.max(saved, time) / total >= .9;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "overflow-hidden rounded-lg border border-line bg-elev",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative aspect-video overflow-hidden bg-surface",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: image,
					alt: imageAlt,
					className: "size-full object-cover",
					style: reduced ? void 0 : {
						transform: `scale(${1.04 + sceneP * .06})`,
						transformOrigin: "50% 40%"
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-bg via-bg/10 to-transparent" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute left-3 top-3 rounded bg-bg/80 px-2 py-1 text-xs tracking-wide text-brass uppercase",
					children: "Hosted lecture"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-x-0 bottom-0 p-4 md:p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-brass",
							children: [
								"Chapter ",
								sceneIndex + 1,
								" of ",
								lesson.scenes.length
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl text-fg md:text-3xl",
							children: scene.title
						}),
						captions ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-2xl text-sm leading-relaxed text-fg/90",
							children: scene.text
						}) : null
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3 p-3 md:p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					ref: barRef,
					role: "slider",
					tabIndex: 0,
					"aria-valuemin": 0,
					"aria-valuemax": total,
					"aria-valuenow": Math.floor(time),
					"aria-label": "Lecture position",
					className: "relative flex h-11 cursor-pointer items-center",
					onPointerDown: (event) => {
						event.target.setPointerCapture?.(event.pointerId);
						seek(event.clientX);
					},
					onPointerMove: (event) => {
						if (event.buttons === 1) seek(event.clientX);
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "relative h-1 w-full rounded-full bg-line",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute inset-y-0 left-0 rounded-full bg-brass",
							style: { width: `${time / total * 100}%` }
						}), starts.map((start, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute top-1/2 h-2 w-px -translate-y-1/2 bg-paper",
							style: { left: `${start / total * 100}%` }
						}, lesson.scenes[index].title))]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setPlaying((p) => !p),
							className: "inline-flex min-h-11 items-center gap-2 rounded-md bg-brass px-4 text-sm font-medium text-brass-ink",
							children: [playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 16 }), playing ? "Pause" : "Play"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-md border border-line px-3 text-sm",
							onClick: () => setTime((t) => Math.max(0, t - 10)),
							children: "−10s"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-md border border-line px-3 text-sm",
							onClick: () => setTime((t) => Math.min(total, t + 10)),
							children: "+10s"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "min-w-24 text-sm text-muted tabular-nums",
							children: [
								formatClock(time),
								" / ",
								formatClock(total)
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "ml-auto flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": captions,
								onClick: () => setCaptions((c) => !c),
								className: cn("inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-3 text-sm", captions && "border-brass text-brass"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Captions, { size: 16 }), "Captions"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-sm text-muted",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sr-only",
									children: "Speed"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: speed,
									onChange: (event) => setSpeed(Number(event.target.value)),
									className: "min-h-11 rounded-md border border-line bg-surface px-2 text-fg",
									children: speeds.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: item,
										children: [item, "×"]
									}, item))
								})]
							})]
						})
					]
				}),
				studied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-moss",
					children: "Lecture marked studied. Progress stays on this device."
				}) : null
			]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
		className: "mt-4 divide-y divide-line rounded-lg border border-line",
		children: lesson.scenes.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => setTime(starts[index]),
			className: cn("flex w-full items-start gap-3 px-4 py-3 text-left", index === sceneIndex && "bg-surface"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-0.5 text-xs text-brass tabular-nums",
				children: formatClock(starts[index])
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block text-sm text-fg",
				children: item.title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-1 block text-sm leading-relaxed text-muted",
				children: item.text
			})] })]
		}) }, item.title))
	})] });
}
function WatchPage() {
	const { moduleId, lessonId } = Route.useParams();
	const found = getLesson(moduleId, lessonId);
	if (!found) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
		className: "font-display text-4xl",
		children: "That lecture is not in the library."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/",
		className: "mt-4 inline-flex min-h-11 items-center text-brass",
		children: "Back to the course"
	})] });
	const { module, lesson } = found;
	const next = nextLesson(module.id, lesson.id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/module/$moduleId",
				params: { moduleId: module.id },
				className: "text-brass",
				children: [
					"Module ",
					module.n,
					" · ",
					module.principle
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 max-w-3xl font-display text-4xl",
			children: lesson.title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 max-w-2xl text-muted",
			children: lesson.blurb
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3 flex flex-wrap gap-2",
			children: lesson.ethics.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "rounded-full border border-line px-3 py-1 text-xs text-muted",
				children: ethicCopy[id].label
			}, id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LecturePlayer, {
				lesson,
				image: `/media/${module.id}.jpg`,
				imageAlt: `Still for ${module.principle}`
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6 flex flex-wrap gap-3",
			children: next?.kind === "lesson" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/watch/$moduleId/$lessonId",
				params: {
					moduleId: next.moduleId,
					lessonId: next.lessonId
				},
				className: "inline-flex min-h-11 items-center rounded-md bg-brass px-4 text-sm font-medium text-brass-ink",
				children: ["Next lecture · ", next.title]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/quiz/$moduleId",
				params: { moduleId: module.id },
				className: "inline-flex min-h-11 items-center rounded-md bg-brass px-4 text-sm font-medium text-brass-ink",
				children: "Sit the module quiz"
			})
		})
	] });
}
//#endregion
export { WatchPage as component };

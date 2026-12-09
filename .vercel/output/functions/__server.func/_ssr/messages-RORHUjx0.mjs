import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as getModule, n as PageHead, o as cn, r as Shell, w as useStudy } from "./shell-B-cF4zfq.mjs";
import { a as Route$5 } from "./router-DDPsx6bh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/messages-RORHUjx0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function MessagesPage() {
	const { topic } = Route$5.useSearch();
	const role = useStudy((s) => s.role);
	const threads = useStudy((s) => s.threads);
	const messages = useStudy((s) => s.messages);
	const lastRead = useStudy((s) => s.lastRead);
	const send = useStudy((s) => s.send);
	const openThread = useStudy((s) => s.openThread);
	const markRead = useStudy((s) => s.markRead);
	const [active, setActive] = (0, import_react.useState)(threads[0]?.id ?? "");
	const [body, setBody] = (0, import_react.useState)("");
	const [subject, setSubject] = (0, import_react.useState)("");
	const [composing, setComposing] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!topic) return;
		const module = getModule(topic);
		if (!module) return;
		const existing = threads.find((thread) => thread.moduleId === topic);
		if (existing) {
			setActive(existing.id);
			setComposing(false);
			return;
		}
		setComposing(true);
		setSubject(`Module ${module.n}: ${module.principle}`);
	}, [topic, threads]);
	(0, import_react.useEffect)(() => {
		if (active) markRead(active);
	}, [
		active,
		markRead,
		role
	]);
	const thread = threads.find((item) => item.id === active) ?? threads[0];
	const notes = (0, import_react.useMemo)(() => messages.filter((note) => note.threadId === thread?.id), [messages, thread?.id]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
		kicker: role === "student" ? "Writing as the student" : "Answering as Rowan Hale",
		title: "Inbox",
		lede: "Messages stay on this device. Switch between Student and Steward to hold both sides of the conversation. Nothing here is sent to a live class."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 md:grid-cols-[16rem_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: () => setComposing((value) => !value),
			className: "mb-3 inline-flex min-h-11 w-full items-center justify-center rounded-md border border-line text-sm",
			children: "New thread"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y divide-line border-y border-line",
			children: threads.map((item) => {
				const unread = messages.some((note) => note.threadId === item.id && note.from !== role && note.at > (lastRead[role]?.[item.id] ?? 0));
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setActive(item.id),
					className: cn("flex min-h-11 w-full items-center justify-between gap-2 py-3 text-left text-sm", thread?.id === item.id && "text-brass"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.subject }), unread ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 shrink-0 rounded-full bg-brass" }) : null]
				}) }, item.id);
			})
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "rounded-lg border border-line",
			children: composing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "space-y-3 p-4",
				onSubmit: (event) => {
					event.preventDefault();
					if (!subject.trim() || !body.trim()) return;
					const id = openThread(subject, body, topic || void 0);
					setActive(id);
					setBody("");
					setSubject("");
					setComposing(false);
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm text-muted",
						children: ["Subject", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: subject,
							onChange: (event) => setSubject(event.target.value),
							className: "mt-1 w-full min-h-11 rounded-md border border-line bg-surface px-3 text-fg"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm text-muted",
						children: ["Message", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							value: body,
							onChange: (event) => setBody(event.target.value),
							rows: 5,
							className: "mt-1 w-full rounded-md border border-line bg-surface p-3 text-fg"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "inline-flex min-h-11 items-center rounded-md bg-brass px-4 text-sm font-medium text-brass-ink",
						children: "Send"
					})
				]
			}) : thread ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-h-80 flex-col",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "border-b border-line px-4 py-3 font-display text-2xl",
						children: thread.subject
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
						className: "flex-1 space-y-4 p-4",
						children: [notes.map((note) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: cn("max-w-[40rem]", note.from === "instructor" ? "text-fg" : "ml-auto"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs tracking-wide text-brass uppercase",
								children: note.from === "instructor" ? "Rowan Hale" : "Student"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm leading-relaxed text-muted",
								children: note.body
							})]
						}, note.id)), notes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "text-sm text-faint",
							children: "No messages in this thread yet."
						}) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "flex gap-2 border-t border-line p-3",
						onSubmit: (event) => {
							event.preventDefault();
							send(thread.id, body);
							setBody("");
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "sr-only",
								htmlFor: "reply",
								children: "Reply"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "reply",
								value: body,
								onChange: (event) => setBody(event.target.value),
								placeholder: role === "instructor" ? "Reply as steward" : "Write to the steward",
								className: "min-h-11 w-full rounded-md border border-line bg-surface px-3 text-fg"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "inline-flex min-h-11 items-center rounded-md bg-brass px-4 text-sm font-medium text-brass-ink",
								children: "Send"
							})
						]
					})
				]
			}) : null
		})]
	})] });
}
//#endregion
export { MessagesPage as component };

import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as modules, d as getModule, o as cn, r as Shell, t as PASS_RATIO, w as useStudy } from "./shell-B-cF4zfq.mjs";
import { r as Route$1 } from "./router-DDPsx6bh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/quiz._moduleId-Bmg9X_LD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function QuizPage() {
	const { moduleId } = Route$1.useParams();
	const module = getModule(moduleId);
	const saveQuiz = useStudy((s) => s.saveQuiz);
	const prior = useStudy((s) => s.quizzes[moduleId]);
	const [answers, setAnswers] = (0, import_react.useState)(() => module?.quiz.map(() => -1) ?? []);
	const [submitted, setSubmitted] = (0, import_react.useState)(false);
	if (!module) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
		className: "font-display text-4xl",
		children: "No quiz under that name."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/",
		className: "mt-4 inline-flex min-h-11 items-center text-brass",
		children: "Back to the course"
	})] });
	const score = module.quiz.reduce((sum, question, index) => sum + (answers[index] === question.a ? 1 : 0), 0) / module.quiz.length;
	const complete = answers.every((answer) => answer >= 0);
	const next = modules.find((item) => item.n === module.n + 1);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/module/$moduleId",
				params: { moduleId: module.id },
				className: "text-brass",
				children: ["Module ", module.n]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
			className: "mt-2 font-display text-4xl",
			children: ["Quiz · ", module.principle]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-2 max-w-2xl text-muted",
			children: [
				"Five questions against the lecture and the public PDC standard. Pass mark ",
				Math.round(PASS_RATIO * 100),
				"%.",
				prior ? ` Best so far: ${Math.round(prior.best * 100)}% from ${prior.attempts} sitting${prior.attempts === 1 ? "" : "s"}.` : ""
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "mt-8 space-y-8",
			children: module.quiz.map((question, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("legend", {
					className: "text-lg text-fg",
					children: [
						index + 1,
						". ",
						question.q
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 space-y-2",
					children: question.choices.map((choice, choiceIndex) => {
						const selected = answers[index] === choiceIndex;
						const show = submitted;
						const correct = choiceIndex === question.a;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: cn("flex min-h-11 cursor-pointer items-start gap-3 rounded-md border px-3 py-3 text-sm", selected ? "border-brass bg-surface" : "border-line", show && correct && "border-moss", show && selected && !correct && "border-faint"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "radio",
								name: `q-${index}`,
								className: "mt-1",
								checked: selected,
								onChange: () => {
									setSubmitted(false);
									setAnswers((current) => current.map((value, i) => i === index ? choiceIndex : value));
								}
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: choice })]
						}, choice);
					})
				}),
				submitted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm leading-relaxed text-muted",
					children: question.why
				}) : null
			] }) }, question.q))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-8 flex flex-wrap items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: !complete,
				onClick: () => {
					setSubmitted(true);
					saveQuiz(module.id, answers, score);
				},
				className: "inline-flex min-h-11 items-center rounded-md bg-brass px-4 text-sm font-medium text-brass-ink disabled:opacity-40",
				children: "Mark this sitting"
			}), submitted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-fg",
				children: [
					Math.round(score * 100),
					"% · ",
					score >= .8 ? "Pass" : "Not yet — the notes above say why"
				]
			}) : null]
		}),
		submitted && score >= .8 && next ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/module/$moduleId",
			params: { moduleId: next.id },
			className: "mt-6 inline-flex min-h-11 items-center text-brass",
			children: ["Next module · ", next.principle]
		}) : null,
		submitted && score >= .8 && !next ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/certificate",
			className: "mt-6 inline-flex min-h-11 items-center text-brass",
			children: "Review your record"
		}) : null
	] });
}
//#endregion
export { QuizPage as component };

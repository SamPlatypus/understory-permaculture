import { modulesA } from "./a";
import { modulesB } from "./b";
import { modulesC } from "./c";
import { standards } from "./standards";
import { lessonSeconds, type Lesson, type Module } from "./types";

export const modules: Module[] = [...modulesA, ...modulesB, ...modulesC];

const moduleIds = new Set(modules.map((m) => m.id));
for (const row of standards) {
  for (const id of row.modules) {
    if (!moduleIds.has(id)) {
      throw new Error(`Standard “${row.topic}” points at missing module ${id}`);
    }
  }
}

const lessonIndex = new Map<string, { module: Module; lesson: Lesson }>();
for (const module of modules) {
  for (const lesson of module.lessons) {
    lessonIndex.set(lesson.id, { module, lesson });
  }
}

export function getModule(id: string) {
  return modules.find((m) => m.id === id);
}

export function getLesson(moduleId: string, lessonId: string) {
  const module = getModule(moduleId);
  const lesson = module?.lessons.find((l) => l.id === lessonId);
  if (!module || !lesson) return undefined;
  return { module, lesson };
}

export function lessonById(id: string) {
  return lessonIndex.get(id);
}

export function allLessons() {
  return modules.flatMap((m) => m.lessons.map((lesson) => ({ module: m, lesson })));
}

export function nextLesson(moduleId: string, lessonId: string) {
  const module = getModule(moduleId);
  if (!module) return undefined;
  const index = module.lessons.findIndex((l) => l.id === lessonId);
  const following = module.lessons[index + 1];
  if (following) return { moduleId: module.id, lessonId: following.id, title: following.title, kind: "lesson" as const };
  return { moduleId: module.id, lessonId: "", title: "Module quiz", kind: "quiz" as const };
}

export function formatClock(seconds: number) {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, "0")}`;
}

export function lessonDuration(lesson: Lesson) {
  return lessonSeconds(lesson);
}

export { lessonSeconds };
export type { Ethic, Lesson, Module, Question, Scene } from "./types";
export { COURSE_HOURS, ethicCopy, JOURNAL_MIN, journalMin, MODULE_HOURS, PASS_RATIO, PROJECT_MIN } from "./types";
export { standardSources, standards } from "./standards";

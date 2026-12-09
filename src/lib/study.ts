import { useEffect } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getModule, lessonDuration, modules, PASS_RATIO, journalMin } from "@/lib/curriculum";

export type Role = "student" | "instructor";

export type Thread = {
  id: string;
  subject: string;
  moduleId?: string;
};

export type Note = {
  id: string;
  threadId: string;
  from: Role;
  body: string;
  at: number;
};

type StudyData = {
  role: Role;
  name: string;
  watched: Record<string, number>;
  quizzes: Record<string, { best: number; answers: number[]; attempts: number }>;
  journals: Record<string, string>;
  threads: Thread[];
  messages: Note[];
  lastRead: Record<Role, Record<string, number>>;
  issuedAt: number | null;
};

type Study = StudyData & {
  setRole: (role: Role) => void;
  setName: (name: string) => void;
  markWatched: (lessonId: string, seconds: number) => void;
  saveQuiz: (moduleId: string, answers: number[], score: number) => void;
  setJournal: (moduleId: string, text: string) => void;
  send: (threadId: string, body: string) => void;
  openThread: (subject: string, body: string, moduleId?: string) => string;
  markRead: (threadId: string) => void;
  issue: () => boolean;
};

const T = 1_730_000_000_000;

const seedThreads: Thread[] = [
  { id: "t-welcome", subject: "Before the first lecture" },
  { id: "t-project", subject: "Office hours: the design record", moduleId: "m12" },
];

const seedMessages: Note[] = [
  {
    id: "n1",
    threadId: "t-welcome",
    from: "instructor",
    at: T,
    body: "Rowan Hale, course steward. Read the ethics before you fall in love with a technique. If a design only works by spending someone else’s water, soil, or unpaid week, it is not finished. When you are ready, tell me the place you are designing for. A balcony counts. A fantasy acreage does not.",
  },
  {
    id: "n2",
    threadId: "t-project",
    from: "instructor",
    at: T + 86_400_000,
    body: "The last module asks for a full design record: people, ethics, climate, zones, water, soils, living systems, buildings, the invisible structures, the shock that defines the site, and a sequence you could start on a Saturday. Ask here when a heading stalls. I would rather see an honest gap than a copied forest.",
  },
];

const initial: StudyData = {
  role: "student",
  name: "",
  watched: {},
  quizzes: {},
  journals: {},
  threads: seedThreads,
  messages: seedMessages,
  lastRead: { student: {}, instructor: { "t-welcome": T, "t-project": T + 86_400_000 } },
  issuedAt: null,
};

export const useStudy = create<Study>()(
  persist(
    (set, get) => ({
      ...initial,
      setRole: (role) => set({ role }),
      setName: (name) => set({ name: name.slice(0, 80) }),
      markWatched: (lessonId, seconds) =>
        set((s) => ({
          watched: { ...s.watched, [lessonId]: Math.max(s.watched[lessonId] ?? 0, seconds) },
        })),
      saveQuiz: (moduleId, answers, score) =>
        set((s) => {
          const prev = s.quizzes[moduleId];
          return {
            quizzes: {
              ...s.quizzes,
              [moduleId]: {
                best: Math.max(prev?.best ?? 0, score),
                answers,
                attempts: (prev?.attempts ?? 0) + 1,
              },
            },
          };
        }),
      setJournal: (moduleId, text) => set((s) => ({ journals: { ...s.journals, [moduleId]: text } })),
      send: (threadId, body) => {
        const text = body.trim();
        if (!text) return;
        const from = get().role;
        const note: Note = {
          id: `n-${Date.now()}`,
          threadId,
          from,
          body: text.slice(0, 4000),
          at: Date.now(),
        };
        set((s) => ({
          messages: [...s.messages, note],
          lastRead: {
            ...s.lastRead,
            [from]: { ...s.lastRead[from], [threadId]: note.at },
          },
        }));
      },
      openThread: (subject, body, moduleId) => {
        const id = `t-${Date.now()}`;
        const from = get().role;
        const at = Date.now();
        const text = body.trim();
        set((s) => ({
          threads: [{ id, subject: subject.slice(0, 120), moduleId }, ...s.threads],
          messages: text
            ? [...s.messages, { id: `n-${at}`, threadId: id, from, body: text.slice(0, 4000), at }]
            : s.messages,
          lastRead: { ...s.lastRead, [from]: { ...s.lastRead[from], [id]: at } },
        }));
        return id;
      },
      markRead: (threadId) => {
        const role = get().role;
        set((s) => ({
          lastRead: { ...s.lastRead, [role]: { ...s.lastRead[role], [threadId]: Date.now() } },
        }));
      },
      issue: () => {
        if (!readyForCertificate(get())) return false;
        if (!get().issuedAt) set({ issuedAt: Date.now() });
        return true;
      },
    }),
    {
      name: "understory-study-v1",
      skipHydration: true,
      partialize: (s) => ({
        role: s.role,
        name: s.name,
        watched: s.watched,
        quizzes: s.quizzes,
        journals: s.journals,
        threads: s.threads,
        messages: s.messages,
        lastRead: s.lastRead,
        issuedAt: s.issuedAt,
      }),
    },
  ),
);

export function useHydrateStudy() {
  useEffect(() => {
    void useStudy.persist.rehydrate();
  }, []);
}

export function lectureRatio(watched: Record<string, number>, lessonId: string, total: number) {
  if (total <= 0) return 0;
  return Math.min(1, (watched[lessonId] ?? 0) / total);
}

export function lectureDone(watched: Record<string, number>, lessonId: string, total: number) {
  return lectureRatio(watched, lessonId, total) >= 0.9;
}

export function moduleLessonProgress(data: Pick<StudyData, "watched">, moduleId: string) {
  const module = getModule(moduleId);
  if (!module) return 0;
  const ratios = module.lessons.map((lesson) => lectureRatio(data.watched, lesson.id, lessonDuration(lesson)));
  return ratios.reduce((a, b) => a + b, 0) / ratios.length;
}

export function requirements(data: Pick<StudyData, "watched" | "quizzes" | "journals">) {
  const items: { id: string; ok: boolean; label: string; href: string }[] = [];
  for (const module of modules) {
    for (const lesson of module.lessons) {
      items.push({
        id: lesson.id,
        ok: lectureDone(data.watched, lesson.id, lessonDuration(lesson)),
        label: `${module.n}. ${lesson.title}`,
        href: `/watch/${module.id}/${lesson.id}`,
      });
    }
    const quiz = data.quizzes[module.id];
    items.push({
      id: `${module.id}-quiz`,
      ok: !!quiz && quiz.best >= PASS_RATIO,
      label: `${module.n}. Quiz · ${module.principle}`,
      href: `/quiz/${module.id}`,
    });
    const journal = (data.journals[module.id] ?? "").trim();
    items.push({
      id: `${module.id}-journal`,
      ok: journal.length >= journalMin(module.id),
      label: module.id === "m12" ? "12. Design record" : `${module.n}. Field journal`,
      href: `/module/${module.id}`,
    });
  }
  const done = items.filter((i) => i.ok).length;
  return { items, done, total: items.length };
}

export function readyForCertificate(data: Pick<StudyData, "watched" | "quizzes" | "journals">) {
  const { done, total } = requirements(data);
  return done === total;
}

export function unreadCount(data: Pick<StudyData, "role" | "messages" | "lastRead">) {
  return data.messages.filter(
    (m) => m.from !== data.role && m.at > (data.lastRead[data.role]?.[m.threadId] ?? 0),
  ).length;
}

export const cohort = [
  { name: "Amina Q.", lectures: 22, quizzes: 7, journals: 6 },
  { name: "Leo Park", lectures: 36, quizzes: 12, journals: 12 },
  { name: "Priya N.", lectures: 9, quizzes: 2, journals: 3 },
  { name: "Sam W.", lectures: 15, quizzes: 4, journals: 4 },
];

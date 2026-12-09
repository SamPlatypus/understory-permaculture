export type Ethic = "earth" | "people" | "fair";

export type Scene = {
  title: string;
  seconds: number;
  text: string;
};

export type Lesson = {
  id: string;
  title: string;
  blurb: string;
  ethics: Ethic[];
  topics: string[];
  scenes: Scene[];
};

export type Question = {
  q: string;
  choices: string[];
  a: number;
  why: string;
};

export type Module = {
  id: string;
  n: number;
  principle: string;
  proverb: string;
  summary: string;
  ethicNote: string;
  mollison: string;
  topics: string[];
  exercise: string;
  lessons: Lesson[];
  quiz: Question[];
};

export const MODULE_HOURS = 6;
export const COURSE_HOURS = 72;
export const PASS_RATIO = 0.8;
export const JOURNAL_MIN = 40;
export const PROJECT_MIN = 240;

export function journalMin(moduleId: string) {
  return moduleId === "m12" ? PROJECT_MIN : JOURNAL_MIN;
}

export function lessonSeconds(lesson: Lesson) {
  return lesson.scenes.reduce((sum, scene) => sum + scene.seconds, 0);
}

export const ethicCopy: Record<Ethic, { label: string; line: string }> = {
  earth: {
    label: "Earth care",
    line: "Provision for all life systems to continue and multiply.",
  },
  people: {
    label: "People care",
    line: "Provision for people to access what they need to exist.",
  },
  fair: {
    label: "Fair share",
    line: "Set limits to consumption and redistribute surplus.",
  },
};

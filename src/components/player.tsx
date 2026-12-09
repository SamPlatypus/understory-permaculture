import { useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play, Subtitles } from "lucide-react";
import { formatClock, lessonDuration, type Lesson } from "@/lib/curriculum";
import { cn } from "@/lib/cn";
import { useStudy } from "@/lib/study";

const speeds = [1, 1.25, 1.5, 1.75];

export function LecturePlayer({
  lesson,
  image,
  imageAlt,
}: {
  lesson: Lesson;
  image: string;
  imageAlt: string;
}) {
  const total = lessonDuration(lesson);
  const saved = useStudy((s) => s.watched[lesson.id] ?? 0);
  const markWatched = useStudy((s) => s.markWatched);
  const [time, setTime] = useState(Math.min(saved, total));
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [captions, setCaptions] = useState(true);
  const [reduced, setReduced] = useState(false);
  const timeRef = useRef(time);
  const barRef = useRef<HTMLDivElement>(null);
  timeRef.current = time;

  const starts = useMemo(() => {
    let cursor = 0;
    return lesson.scenes.map((scene) => {
      const start = cursor;
      cursor += scene.seconds;
      return start;
    });
  }, [lesson]);

  const sceneIndex = Math.min(
    lesson.scenes.length - 1,
    starts.findIndex((start, i) => time < start + lesson.scenes[i].seconds) === -1
      ? lesson.scenes.length - 1
      : starts.findIndex((start, i) => time < start + lesson.scenes[i].seconds),
  );
  const scene = lesson.scenes[Math.max(0, sceneIndex)];
  const sceneStart = starts[Math.max(0, sceneIndex)] ?? 0;
  const sceneP = scene.seconds ? Math.min(1, (time - sceneStart) / scene.seconds) : 0;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = ((now - last) / 1000) * speed;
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
  }, [playing, speed, total]);

  useEffect(() => {
    const id = window.setInterval(() => markWatched(lesson.id, timeRef.current), 1500);
    return () => {
      window.clearInterval(id);
      markWatched(lesson.id, timeRef.current);
    };
  }, [lesson.id, markWatched]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (event.key === " ") {
        event.preventDefault();
        setPlaying((p) => !p);
      } else if (event.key === "ArrowRight") {
        setTime((t) => Math.min(total, t + 10));
      } else if (event.key === "ArrowLeft") {
        setTime((t) => Math.max(0, t - 10));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [total]);

  const seek = (clientX: number) => {
    const rect = barRef.current?.getBoundingClientRect();
    if (!rect) return;
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    setTime(ratio * total);
  };

  const studied = Math.max(saved, time) / total >= 0.9;

  return (
    <div>
      <div className="overflow-hidden rounded-lg border border-line bg-elev">
        <div className="relative aspect-video overflow-hidden bg-surface">
          <img
            src={image}
            alt={imageAlt}
            className="size-full object-cover"
            style={reduced ? undefined : { transform: `scale(${1.04 + sceneP * 0.06})`, transformOrigin: "50% 40%" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/10 to-transparent" />
          <div className="absolute left-3 top-3 rounded bg-bg/80 px-2 py-1 text-xs tracking-wide text-brass uppercase">
            Hosted lecture
          </div>
          <div className="absolute inset-x-0 bottom-0 p-4 md:p-6">
            <p className="text-xs text-brass">Chapter {sceneIndex + 1} of {lesson.scenes.length}</p>
            <h2 className="font-display text-2xl text-fg md:text-3xl">{scene.title}</h2>
            {captions ? <p className="mt-2 max-w-2xl text-sm leading-relaxed text-fg/90">{scene.text}</p> : null}
          </div>
        </div>
        <div className="space-y-3 p-3 md:p-4">
          <div
            ref={barRef}
            role="slider"
            tabIndex={0}
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={Math.floor(time)}
            aria-label="Lecture position"
            className="relative flex h-11 cursor-pointer items-center"
            onPointerDown={(event) => {
              (event.target as HTMLElement).setPointerCapture?.(event.pointerId);
              seek(event.clientX);
            }}
            onPointerMove={(event) => {
              if (event.buttons === 1) seek(event.clientX);
            }}
          >
            <span className="relative h-1 w-full rounded-full bg-line">
              <span className="absolute inset-y-0 left-0 rounded-full bg-brass" style={{ width: `${(time / total) * 100}%` }} />
              {starts.map((start, index) => (
                <span
                  key={lesson.scenes[index].title}
                  className="absolute top-1/2 h-2 w-px -translate-y-1/2 bg-paper"
                  style={{ left: `${(start / total) * 100}%` }}
                />
              ))}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-brass px-4 text-sm font-medium text-brass-ink"
            >
              {playing ? <Pause size={16} /> : <Play size={16} />}
              {playing ? "Pause" : "Play"}
            </button>
            <button type="button" className="min-h-11 rounded-md border border-line px-3 text-sm" onClick={() => setTime((t) => Math.max(0, t - 10))}>
              −10s
            </button>
            <button type="button" className="min-h-11 rounded-md border border-line px-3 text-sm" onClick={() => setTime((t) => Math.min(total, t + 10))}>
              +10s
            </button>
            <p className="min-w-24 text-sm text-muted tabular-nums">
              {formatClock(time)} / {formatClock(total)}
            </p>
            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                aria-pressed={captions}
                onClick={() => setCaptions((c) => !c)}
                className={cn("inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-3 text-sm", captions && "border-brass text-brass")}
              >
                <Subtitles size={16} />
                Captions
              </button>
              <label className="text-sm text-muted">
                <span className="sr-only">Speed</span>
                <select
                  value={speed}
                  onChange={(event) => setSpeed(Number(event.target.value))}
                  className="min-h-11 rounded-md border border-line bg-surface px-2 text-fg"
                >
                  {speeds.map((item) => (
                    <option key={item} value={item}>
                      {item}×
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
          {studied ? <p className="text-sm text-moss">Lecture marked studied. Progress stays on this device.</p> : null}
        </div>
      </div>
      <ol className="mt-4 divide-y divide-line rounded-lg border border-line">
        {lesson.scenes.map((item, index) => (
          <li key={item.title}>
            <button
              type="button"
              onClick={() => setTime(starts[index])}
              className={cn("flex w-full items-start gap-3 px-4 py-3 text-left", index === sceneIndex && "bg-surface")}
            >
              <span className="mt-0.5 text-xs text-brass tabular-nums">{formatClock(starts[index])}</span>
              <span>
                <span className="block text-sm text-fg">{item.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">{item.text}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

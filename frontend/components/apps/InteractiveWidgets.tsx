"use client";

import { startTransition, useEffect, useMemo, useState } from "react";

import { examSubjects } from "@/lib/app-catalog";

export function QuizTrainer() {
  const questions = [
    { q: "Which HTML tag is used for the largest heading?", options: ["<h6>", "<head>", "<h1>", "<header>"], answer: "<h1>" },
    { q: "What does CSS stand for?", options: ["Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Syntax", "Computer Style System"], answer: "Cascading Style Sheets" },
  ];
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const current = questions[step];

  function submit() {
    if (!selected) return;
    if (selected === current.answer) setScore((s) => s + 1);
    startTransition(() => {
      setSelected(null);
      setStep((s) => Math.min(s + 1, questions.length));
    });
  }

  if (step >= questions.length) {
    return <MetricCard title="Quiz Completed" value={`${score}/${questions.length}`} helper="Instant scoring is enabled for practice sessions." />;
  }

  return (
    <div className="surface rounded-[28px] p-6">
      <p className="text-sm font-semibold text-[var(--brand)]">Timed Quiz Mode</p>
      <h2 className="mt-2 text-2xl font-bold">{current.q}</h2>
      <div className="mt-5 grid gap-3">
        {current.options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setSelected(option)}
            className={`rounded-2xl border px-4 py-4 text-left text-sm font-semibold ${
              selected === option ? "border-[var(--brand)] bg-[var(--brand-soft)]" : "border-[var(--border)] bg-[var(--surface-muted)]"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
      <button type="button" onClick={submit} className="mt-5 rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white">
        Submit Answer
      </button>
    </div>
  );
}

export function CBTPanel() {
  const [seconds, setSeconds] = useState(15 * 60);
  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => Math.max(s - 1, 0)), 1000);
    return () => clearInterval(timer);
  }, []);
  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const remainder = String(seconds % 60).padStart(2, "0");

  return (
    <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
      <div className="surface rounded-[28px] p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-[var(--brand)]">Computer Based Test</p>
            <h2 className="mt-2 text-2xl font-bold">WAEC Mathematics Mock</h2>
          </div>
          <div className="rounded-2xl bg-[#fff4a3] px-4 py-3 text-lg font-black text-slate-900">{minutes}:{remainder}</div>
        </div>
        <div className="mt-6 rounded-[22px] bg-[var(--surface-muted)] p-5">
          <p className="text-lg font-semibold">If 3x + 5 = 20, what is x?</p>
          <div className="mt-4 grid gap-3">
            {["3", "4", "5", "6"].map((choice) => (
              <label key={choice} className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-white px-4 py-3">
                <input type="radio" name="cbt-question" />
                {choice}
              </label>
            ))}
          </div>
        </div>
      </div>
      <div className="surface rounded-[28px] p-6">
        <h3 className="text-xl font-bold">Question Navigator</h3>
        <div className="mt-4 grid grid-cols-5 gap-3">
          {Array.from({ length: 20 }).map((_, index) => (
            <button key={index} type="button" className={`rounded-xl px-3 py-3 text-sm font-semibold ${index === 0 ? "bg-[var(--brand)] text-white" : "bg-[var(--surface-muted)]"}`}>
              {index + 1}
            </button>
          ))}
        </div>
        <button type="button" className="mt-6 w-full rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white">
          Submit CBT
        </button>
      </div>
    </div>
  );
}

export function ScientificCalculatorWidget() {
  const [display, setDisplay] = useState("0");
  const buttons = ["7", "8", "9", "/", "sin", "4", "5", "6", "*", "cos", "1", "2", "3", "-", "tan", "0", ".", "(", ")", "+", "C", "sqrt", "^", "="];

  function onPress(value: string) {
    if (value === "C") return setDisplay("0");
    if (value === "=") {
      try {
        const normalized = display.replace(/\^/g, "**").replace(/sqrt/g, "Math.sqrt").replace(/sin/g, "Math.sin").replace(/cos/g, "Math.cos").replace(/tan/g, "Math.tan");
        // eslint-disable-next-line no-new-func
        const result = Function(`return (${normalized})`)();
        return setDisplay(String(result));
      } catch {
        return setDisplay("Error");
      }
    }
    setDisplay((current) => (current === "0" || current === "Error" ? value : `${current}${value}`));
  }

  return (
    <div className="surface max-w-xl rounded-[28px] p-6">
      <div className="rounded-[22px] bg-[var(--code-bg)] px-5 py-6 text-right text-3xl font-black text-white">{display}</div>
      <div className="mt-5 grid grid-cols-5 gap-3">
        {buttons.map((button) => (
          <button key={button} type="button" onClick={() => onPress(button)} className="rounded-2xl bg-[var(--surface-muted)] px-3 py-4 text-sm font-semibold">
            {button}
          </button>
        ))}
      </div>
    </div>
  );
}

export function GPAWidget() {
  const [courses, setCourses] = useState([
    { credit: 3, grade: 4 },
    { credit: 2, grade: 3 },
    { credit: 3, grade: 4 },
  ]);
  const gpa = useMemo(() => {
    const totals = courses.reduce((acc, course) => ({ points: acc.points + course.credit * course.grade, credits: acc.credits + course.credit }), { points: 0, credits: 0 });
    return totals.credits ? (totals.points / totals.credits).toFixed(2) : "0.00";
  }, [courses]);

  return (
    <div className="surface rounded-[28px] p-6">
      <h2 className="text-2xl font-bold">GPA Calculator</h2>
      <div className="mt-5 grid gap-4">
        {courses.map((course, index) => (
          <div key={index} className="grid gap-3 md:grid-cols-2">
            <input type="number" value={course.credit} onChange={(e) => setCourses((items) => items.map((item, i) => i === index ? { ...item, credit: Number(e.target.value) } : item))} className="rounded-2xl border border-[var(--border)] px-4 py-3" />
            <input type="number" value={course.grade} onChange={(e) => setCourses((items) => items.map((item, i) => i === index ? { ...item, grade: Number(e.target.value) } : item))} className="rounded-2xl border border-[var(--border)] px-4 py-3" />
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-[22px] bg-[var(--brand-soft)] p-5 text-xl font-black text-[var(--brand-dark)]">Current GPA: {gpa}</div>
    </div>
  );
}

export function GradePredictorWidget() {
  const [current, setCurrent] = useState(54);
  const [target, setTarget] = useState(65);
  const [remaining, setRemaining] = useState(30);
  const needed = Math.max(0, Math.ceil((target * 100 - current * (100 - remaining)) / remaining));
  return <MetricCard title="Grade Predictor" value={`${needed}%`} helper={`You need about ${needed}% on the remaining ${remaining}% of work to hit your target.`} controls={<div className="grid gap-3 md:grid-cols-3"><input type="number" value={current} onChange={(e) => setCurrent(Number(e.target.value))} className="rounded-2xl border border-[var(--border)] px-4 py-3" /><input type="number" value={target} onChange={(e) => setTarget(Number(e.target.value))} className="rounded-2xl border border-[var(--border)] px-4 py-3" /><input type="number" value={remaining} onChange={(e) => setRemaining(Number(e.target.value))} className="rounded-2xl border border-[var(--border)] px-4 py-3" /></div>} />;
}

export function StudyTimerWidget() {
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(interval);
  }, [running]);
  const min = String(Math.floor(seconds / 60)).padStart(2, "0");
  const sec = String(seconds % 60).padStart(2, "0");
  return (
    <div className="surface rounded-[28px] p-6 text-center">
      <p className="text-sm font-semibold text-[var(--brand)]">Pomodoro Focus</p>
      <div className="mt-4 text-6xl font-black">{min}:{sec}</div>
      <div className="mt-6 flex justify-center gap-3">
        <button type="button" onClick={() => setRunning(true)} className="rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white">Start</button>
        <button type="button" onClick={() => setRunning(false)} className="rounded-full border border-[var(--border)] px-5 py-3 text-sm font-semibold">Pause</button>
        <button type="button" onClick={() => { setRunning(false); setSeconds(25 * 60); }} className="rounded-full border border-[var(--border)] px-5 py-3 text-sm font-semibold">Reset</button>
      </div>
    </div>
  );
}

export function TypingTestWidget() {
  const sample = "Past questions and interactive coding tools help learners improve speed, confidence, and exam readiness.";
  const [value, setValue] = useState("");
  const words = value.trim().split(/\s+/).filter(Boolean).length;
  const accuracy = sample.slice(0, value.length).split("").filter((char, index) => char === value[index]).length;
  const percent = value.length ? Math.round((accuracy / value.length) * 100) : 100;
  return (
    <div className="surface rounded-[28px] p-6">
      <p className="rounded-[22px] bg-[var(--surface-muted)] p-5 text-lg leading-8">{sample}</p>
      <textarea value={value} onChange={(e) => setValue(e.target.value)} className="mt-5 min-h-40 w-full rounded-[22px] border border-[var(--border)] px-4 py-4 outline-none" placeholder="Start typing here..." />
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <MetricCard title="Words Typed" value={String(words)} helper="Track speed as you type." />
        <MetricCard title="Accuracy" value={`${percent}%`} helper="Character match against the prompt." />
      </div>
    </div>
  );
}

export function FlashcardWidget() {
  const cards = [
    { front: "HTML", back: "HyperText Markup Language" },
    { front: "WAEC", back: "West African Examinations Council" },
    { front: "SQL", back: "Structured Query Language" },
  ];
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="surface rounded-[28px] p-6 text-center">
      <button type="button" onClick={() => setFlipped((v) => !v)} className="mx-auto flex min-h-56 w-full max-w-xl items-center justify-center rounded-[28px] bg-[var(--surface-muted)] p-8 text-3xl font-black">
        {flipped ? cards[index].back : cards[index].front}
      </button>
      <div className="mt-5 flex justify-center gap-3">
        <button type="button" onClick={() => { setFlipped(false); setIndex((i) => (i === 0 ? cards.length - 1 : i - 1)); }} className="rounded-full border border-[var(--border)] px-5 py-3 text-sm font-semibold">Prev</button>
        <button type="button" onClick={() => { setFlipped(false); setIndex((i) => (i + 1) % cards.length); }} className="rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white">Next</button>
      </div>
    </div>
  );
}

export function CodingChallengeWidget() {
  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_0.7fr]">
      <div className="surface rounded-[28px] p-6">
        <p className="text-sm font-semibold text-[var(--brand)]">Challenge #07</p>
        <h2 className="mt-2 text-2xl font-bold">Reverse a sentence without using `.reverse()`</h2>
        <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">Write a JavaScript function that reverses the word order of a sentence. Example input: `"learn code fast"` should return `"fast code learn"`.</p>
        <textarea className="mt-5 min-h-56 w-full rounded-[22px] border border-[var(--border)] bg-[var(--code-bg)] p-4 font-mono text-sm text-white outline-none" defaultValue={`function reverseSentence(sentence) {\n  // solve here\n}`} />
      </div>
      <div className="surface rounded-[28px] p-6">
        <h3 className="text-xl font-bold">Hints</h3>
        <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
          <li>Split the sentence into an array using spaces.</li>
          <li>Loop from the end toward the beginning.</li>
          <li>Join the result back with spaces.</li>
        </ul>
      </div>
    </div>
  );
}

export function PerformanceWidget() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      <MetricCard title="Average Score" value="78%" helper="Across the last 12 quiz sessions." />
      <MetricCard title="Weak Subject" value="Mathematics" helper="Focus on algebra and word problems next." />
      <MetricCard title="Progress Trend" value="+12%" helper="Compared with the previous revision cycle." />
    </div>
  );
}

export function ResourceLibraryWidget() {
  return (
    <div className="surface rounded-[28px] p-6">
      <div className="grid gap-4 md:grid-cols-3">
        <input placeholder="Search PDFs and slides" className="rounded-2xl border border-[var(--border)] px-4 py-3" />
        <select className="rounded-2xl border border-[var(--border)] px-4 py-3"><option>All Subjects</option><option>Mathematics</option><option>ICT</option></select>
        <select className="rounded-2xl border border-[var(--border)] px-4 py-3"><option>All Levels</option><option>BECE</option><option>WAEC</option><option>Tertiary</option></select>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {examSubjects.map((item) => (
          <div key={`${item.subject}-${item.year}`} className="rounded-[22px] bg-[var(--surface-muted)] p-5">
            <p className="text-sm font-semibold text-[var(--brand)]">{item.year}</p>
            <h3 className="mt-2 text-xl font-bold">{item.subject}</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Level-tagged revision PDF and slide notes.</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SearchWidget() {
  return <MetricCard title="Global Search" value="Tutorials + Exams + Files" helper="Search can span lessons, references, exam papers, PDFs, slides, and tools from one query." controls={<input placeholder="Search everything..." className="w-full rounded-2xl border border-[var(--border)] px-4 py-3" />} />;
}

export function TrendingWidget() {
  return (
    <div className="surface rounded-[28px] p-6">
      <h2 className="text-2xl font-bold">Trending Content</h2>
      <div className="mt-5 space-y-3">
        {["WAEC Mathematics 2024", "HTML Tutorial", "SQL Certificate Prep", "Typing Speed Test"].map((item, index) => (
          <div key={item} className="flex items-center justify-between rounded-[22px] bg-[var(--surface-muted)] px-5 py-4">
            <p className="font-semibold">{index + 1}. {item}</p>
            <span className="text-sm text-slate-500">{(index + 2) * 120} views</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RecommendationWidget() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {["Finish CSS Tutorial", "Take a WAEC English mock", "Review SQL reference joins", "Open PDF: Algebra recap"].map((item) => (
        <div key={item} className="surface rounded-[24px] p-5">
          <p className="text-sm font-semibold text-[var(--brand)]">Recommended Next</p>
          <h3 className="mt-2 text-xl font-bold">{item}</h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Suggested from recent progress, saved items, and weak-topic analysis.</p>
        </div>
      ))}
    </div>
  );
}

export function AITutorWidget() {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Ask a study question and I will explain it in simpler steps." },
  ]);
  const [input, setInput] = useState("");
  function send() {
    if (!input.trim()) return;
    setMessages((current) => [
      ...current,
      { role: "user", text: input },
      { role: "assistant", text: `Here is a clear explanation for "${input}": break the topic into definitions, examples, and one practice step.` },
    ]);
    setInput("");
  }
  return (
    <div className="surface rounded-[28px] p-6">
      <div className="space-y-3">
        {messages.map((message, index) => (
          <div key={index} className={`rounded-[22px] px-4 py-3 ${message.role === "assistant" ? "bg-[var(--surface-muted)]" : "bg-[var(--brand-soft)]"}`}>
            {message.text}
          </div>
        ))}
      </div>
      <div className="mt-5 flex gap-3">
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask the AI tutor..." className="flex-1 rounded-2xl border border-[var(--border)] px-4 py-3" />
        <button type="button" onClick={send} className="rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white">Ask</button>
      </div>
    </div>
  );
}

export function MetricCard({ title, value, helper, controls }: { title: string; value: string; helper: string; controls?: React.ReactNode }) {
  return (
    <div className="surface rounded-[24px] p-5">
      <p className="text-sm font-semibold text-[var(--brand)]">{title}</p>
      <p className="mt-3 text-3xl font-black">{value}</p>
      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{helper}</p>
      {controls ? <div className="mt-4">{controls}</div> : null}
    </div>
  );
}

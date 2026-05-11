"use client";

import { useMemo, useState } from "react";

import { Quiz as QuizType } from "@/types";

type QuizProps = {
  items: QuizType[];
};

export function Quiz({ items }: QuizProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = useMemo(() => {
    return items.reduce((total, item) => total + (answers[item._id] === item.answer ? 1 : 0), 0);
  }, [answers, items]);

  return (
    <div className="surface rounded-[28px] p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Practice Quiz</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Submit your answers to check understanding and track progress.
          </p>
        </div>
        {submitted && (
          <div className="rounded-2xl bg-[var(--brand-soft)] px-4 py-3 text-sm font-semibold text-[var(--brand-dark)]">
            Score: {score}/{items.length}
          </div>
        )}
      </div>

      <div className="space-y-6">
        {items.map((item, index) => (
          <div key={item._id} className="rounded-[22px] bg-[var(--surface-muted)] p-5">
            <p className="text-base font-semibold">
              {index + 1}. {item.question}
            </p>
            <div className="mt-4 space-y-2">
              {item.options.map((option) => {
                const checked = answers[item._id] === option;
                const isCorrect = submitted && item.answer === option;
                const isWrong = submitted && checked && item.answer !== option;

                return (
                  <label
                    key={option}
                    className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 ${
                      isCorrect
                        ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                        : isWrong
                          ? "border-red-400 bg-red-50 text-red-800"
                          : "border-[var(--border)]"
                    }`}
                  >
                    <input
                      type="radio"
                      name={item._id}
                      checked={checked}
                      onChange={() => setAnswers((current) => ({ ...current, [item._id]: option }))}
                    />
                    {option}
                  </label>
                );
              })}
            </div>
            {submitted && <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{item.explanation}</p>}
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setSubmitted(true)}
        className="mt-6 rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white"
      >
        Check Answers
      </button>
    </div>
  );
}

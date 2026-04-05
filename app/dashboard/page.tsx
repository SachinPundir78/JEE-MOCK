"use client";

import { useState } from "react";
import Link from "next/link";
import { questions, type Subject, type Difficulty } from "@/data/questions";

type AnswerState = {
  [questionId: number]: number;
};

const subjectColors: Record<Subject, string> = {
  Physics: "text-sky border-sky/30 bg-sky/10",
  Chemistry: "text-gold border-gold/30 bg-gold/10",
  Mathematics: "text-ember border-ember/30 bg-ember/10",
};

const difficultyDot: Record<Difficulty, string> = {
  Easy: "bg-green-400",
  Medium: "bg-yellow-400",
  Hard: "bg-ember",
};

export default function DashboardPage() {
  const [answers, setAnswers] = useState<AnswerState>({});
  const [filter, setFilter] = useState<Subject | "All">("All");

  const filtered =
    filter === "All"
      ? questions
      : questions.filter((q) => q.subject === filter);

  const totalAnswered = Object.keys(answers).length;
  const totalCorrect = Object.entries(answers).filter(
    ([id, idx]) =>
      questions.find((q) => q.id === Number(id))?.correctIndex === Number(idx),
  ).length;

  const handleSelect = (questionId: number, optionIndex: number) => {
    // Remove the condition to allow re-selection
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const scorePercent =
    totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  return (
    <main className="min-h-screen bg-ink grid-bg relative overflow-hidden">
      {/* Ambient glows */}
      <div className="pointer-events-none fixed top-0 right-0 w-[600px] h-[600px] rounded-full bg-gold opacity-[0.04] blur-[140px]" />
      <div className="pointer-events-none fixed bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-ember opacity-[0.05] blur-[120px]" />

      {/* Sticky header */}
      <header className="sticky top-0 z-30 bg-ink/90 backdrop-blur-xl border-b border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-7 h-7 rounded bg-gold flex items-center justify-center">
              <span className="font-display font-black text-ink text-xs">
                J
              </span>
            </div>
            <span className="font-mono text-xs text-chalk-dim group-hover:text-chalk transition-colors tracking-widest uppercase hidden sm:block">
              ← Back
            </span>
          </Link>

          <div className="flex items-center gap-4">
            {totalAnswered > 0 && (
              <div className="hidden sm:flex items-center gap-2 bg-ink-soft border border-white/10 rounded-full px-4 py-1.5">
                <span className="font-mono text-xs text-chalk-dim">
                  {totalCorrect}/{totalAnswered}
                </span>
                <div className="w-px h-3 bg-white/20" />
                <span
                  className={`font-mono text-xs font-medium ${
                    scorePercent >= 70
                      ? "text-green-400"
                      : scorePercent >= 40
                        ? "text-yellow-400"
                        : "text-ember"
                  }`}
                >
                  {scorePercent}%
                </span>
              </div>
            )}
            <div className="font-mono text-xs text-chalk-dim/50">
              {filtered.length} questions
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Page title */}
        <div className="mb-8">
          <h1 className="font-display font-black text-4xl sm:text-5xl text-chalk mb-2">
            Mock Test
          </h1>
          <p className="font-mono text-sm text-chalk-dim/60">
            Select one answer per question. Results appear instantly.
          </p>
        </div>

        {/* Subject filter */}
        <div className="flex gap-2 flex-wrap mb-8">
          {(["All", "Physics", "Chemistry", "Mathematics"] as const).map(
            (s) => (
              <button
                type="button"
                key={s}
                onClick={() => setFilter(s)}
                className={`font-mono text-xs px-4 py-2 rounded-full border transition-all duration-200 ${
                  filter === s
                    ? "bg-gold text-ink border-gold font-medium"
                    : "text-chalk-dim border-white/10 hover:border-white/30 hover:text-chalk"
                }`}
              >
                {s}
              </button>
            ),
          )}
        </div>

        {/* Progress bar */}
        {totalAnswered > 0 && (
          <div className="mb-8 bg-ink-soft rounded-full h-1.5 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                scorePercent >= 70
                  ? "bg-green-400"
                  : scorePercent >= 40
                    ? "bg-yellow-400"
                    : "bg-ember"
              }`}
              style={{ width: `${(totalAnswered / questions.length) * 100}%` }}
            />
          </div>
        )}

        {/* Questions */}
        <div className="space-y-6">
          {filtered.map((q) => {
            const selected = answers[q.id];
            const answered = selected !== undefined;
            const isCorrect = answered && selected === q.correctIndex;

            return (
              <div
                key={q.id}
                className={`relative bg-ink-soft border rounded-2xl overflow-hidden transition-all duration-300 ${
                  !answered
                    ? "border-white/[0.08] hover:border-white/20"
                    : isCorrect
                      ? "border-green-500/40"
                      : "border-red-500/40"
                }`}
              >
                {/* Top bar */}
                <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.05]">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-chalk-dim/40">
                      Q{q.id}
                    </span>
                    <span
                      className={`font-mono text-[10px] border rounded-full px-2 py-0.5 ${subjectColors[q.subject]}`}
                    >
                      {q.subject}
                    </span>
                    <div className="flex items-center gap-1">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${difficultyDot[q.difficulty]}`}
                      />
                      <span className="font-mono text-[10px] text-chalk-dim/40">
                        {q.difficulty}
                      </span>
                    </div>
                  </div>
                  {answered && (
                    <span
                      className={`font-mono text-xs font-medium ${isCorrect ? "text-green-400" : "text-red-400"}`}
                    >
                      {isCorrect ? "✓ Correct" : "✗ Wrong"}
                    </span>
                  )}
                </div>

                {/* Question text */}
                <div className="px-5 py-4">
                  <p className="font-body text-chalk text-base leading-relaxed">
                    {q.question}
                  </p>
                </div>

                {/* Options */}
                <div className="px-5 pb-5 grid sm:grid-cols-2 gap-2">
                  {q.options.map((opt, i) => {
                    const isSelected = selected === i;
                    const isCorrectOpt = i === q.correctIndex;
                    const showIcon = answered && (isCorrectOpt || isSelected);

                    let optClass =
                      "relative flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-body transition-all duration-200 text-left w-full ";

                    if (!answered) {
                      optClass +=
                        "border-white/10 text-chalk-dim cursor-pointer hover:border-gold/40 hover:text-chalk hover:bg-gold/5";
                    } else if (isCorrectOpt) {
                      optClass +=
                        "border-green-500 bg-green-500/20 text-green-300 cursor-default";
                    } else if (isSelected && !isCorrectOpt) {
                      optClass +=
                        "border-red-500 bg-red-500/20 text-red-300 cursor-default";
                    } else {
                      optClass +=
                        "border-white/[0.05] text-chalk-dim/30 cursor-default";
                    }

                    return (
                      <button
                        type="button"
                        key={i}
                        onClick={() => handleSelect(q.id, i)}
                        className={optClass}
                        disabled={answered} // Optional: disable button after answering
                      >
                        <span
                          className={`font-mono text-xs w-5 h-5 rounded flex items-center justify-center shrink-0 ${
                            !answered
                              ? "bg-white/5 text-chalk-dim"
                              : isCorrectOpt
                                ? "bg-green-500/30 text-green-400"
                                : isSelected
                                  ? "bg-red-500/30 text-red-400"
                                  : "bg-white/5 text-chalk-dim/30"
                          }`}
                        >
                          {String.fromCharCode(65 + i)}
                        </span>

                        <span className="flex-1 text-left">{opt}</span>

                        {showIcon && (
                          <span
                            className={`font-bold text-base shrink-0 ml-2 ${isCorrectOpt ? "text-green-400" : "text-red-400"}`}
                          >
                            {isCorrectOpt ? "✓" : "✗"}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation */}
                {answered && (
                  <div className="mx-5 mb-5 p-3 rounded-xl bg-ink-muted border border-white/[0.05]">
                    <p className="font-mono text-xs text-chalk-dim/70 leading-relaxed">
                      <span className="text-gold">Explanation: </span>
                      {q.explanation}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Summary footer */}
        {totalAnswered === questions.length && (
          <div className="mt-10 bg-ink-soft border border-gold/20 rounded-2xl p-8 text-center gold-glow">
            <p className="font-mono text-xs text-chalk-dim/60 tracking-widest uppercase mb-2">
              Test Complete
            </p>
            <p className="font-display font-bold text-5xl text-gold mb-2">
              {scorePercent}%
            </p>
            <p className="font-body text-chalk-dim mb-6">
              {totalCorrect} correct out of {questions.length} questions
            </p>
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="font-mono text-sm bg-gold text-ink px-8 py-3 rounded-lg hover:bg-gold-dim transition-colors"
            >
              Retry Test →
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

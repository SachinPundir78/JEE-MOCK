"use client";

import { useState } from "react";
import type { Question } from "@/data/questions";

interface Props {
  question: Question;
  index: number;
}

const subjectColors: Record<
  Question["subject"],
  { badge: string; dot: string }
> = {
  Physics: {
    badge: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    dot: "bg-blue-400",
  },
  Chemistry: {
    badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    dot: "bg-emerald-400",
  },
  Mathematics: {
    badge: "bg-amber-DEFAULT/10 text-amber-DEFAULT border-amber-DEFAULT/20",
    dot: "bg-amber-DEFAULT",
  },
};

const difficultyColor: Record<Question["difficulty"], string> = {
  Easy: "text-emerald-400",
  Medium: "text-amber-DEFAULT",
  Hard: "text-red-400",
};

const LABELS = ["A", "B", "C", "D"];

export default function QuestionCard({ question, index }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const isAnswered = selected !== null;
  const isCorrect = selected === question.correctIndex;
  const colors = subjectColors[question.subject];

  function handleSelect(optionIndex: number) {
    if (isAnswered) return;
    setSelected(optionIndex);
  }

  function getOptionClass(i: number): string {
    const base =
      "option-btn w-full flex items-start gap-3 p-4 rounded-xl border text-left font-body text-sm leading-relaxed ";

    if (!isAnswered) {
      return base + "border-white/8 glass text-paper/80 cursor-pointer";
    }

    if (i === question.correctIndex) {
      return (
        base +
        "border-signal-green/40 bg-signal-green/10 text-signal-green cursor-not-allowed"
      );
    }

    if (i === selected) {
      return (
        base +
        "border-signal-red/40 bg-signal-red/10 text-signal-red cursor-not-allowed"
      );
    }

    return (
      base + "border-white/5 bg-transparent text-paper/30 cursor-not-allowed"
    );
  }

  function getOptionIcon(i: number): string {
    if (!isAnswered) return LABELS[i];
    if (i === question.correctIndex) return "✓";
    if (i === selected) return "✗";
    return LABELS[i];
  }

  function getLabelClass(i: number): string {
    const base =
      "flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-mono font-bold border ";
    if (!isAnswered) {
      return base + "border-white/15 text-paper/50";
    }
    if (i === question.correctIndex) {
      return (
        base + "border-signal-green/50 bg-signal-green/20 text-signal-green"
      );
    }
    if (i === selected) {
      return base + "border-signal-red/50 bg-signal-red/20 text-signal-red";
    }
    return base + "border-white/8 text-paper/20";
  }

  return (
    <div
      className="glass rounded-2xl border border-white/7 overflow-hidden card-hover animate-fade-up"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Card header */}
      <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-white/5">
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono border ${colors.badge}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
            {question.subject}
          </span>
          {/* <span className="text-paper/30 text-xs font-mono">
            {question.topic}
          </span> */}
        </div>
        <div className="flex items-center gap-3">
          <span
            className={`text-xs font-mono font-semibold ${difficultyColor[question.difficulty]}`}
          >
            {question.difficulty}
          </span>
          <span className="text-paper/20 text-xs font-mono">Q{index + 1}</span>
        </div>
      </div>

      {/* Question text */}
      <div className="px-5 pt-5 pb-4">
        <p className="font-body text-paper/90 text-[15px] leading-relaxed">
          {question.question}
        </p>
      </div>

      {/* Options */}
      <div className="px-5 pb-5 flex flex-col gap-2.5">
        {question.options.map((option, i) => (
          <button
            key={i}
            onClick={() => handleSelect(i)}
            disabled={isAnswered}
            className={getOptionClass(i)}
          >
            <span className={getLabelClass(i)}>{getOptionIcon(i)}</span>
            <span className="pt-0.5">{option}</span>
          </button>
        ))}
      </div>

      {/* Result banner */}
      {isAnswered && (
        <div
          className={`mx-5 mb-4 px-4 py-3 rounded-xl text-sm font-body flex items-center gap-2 ${
            isCorrect
              ? "bg-signal-green/10 border border-signal-green/20 text-signal-green"
              : "bg-signal-red/10 border border-signal-red/20 text-signal-red"
          }`}
        >
          <span className="text-base">{isCorrect ? "🎯" : "💡"}</span>
          <span className="font-semibold">
            {isCorrect ? "Correct! Well done." : "Incorrect."}
          </span>
          {!isCorrect && (
            <span className="text-paper/50 text-xs ml-1">
              Correct answer:{" "}
              <span className="font-mono font-bold text-signal-green">
                {LABELS[question.correctIndex]}
              </span>
            </span>
          )}
        </div>
      )}

      {/* Explanation toggle */}
      {isAnswered && (
        <div className="px-5 pb-5">
          <button
            onClick={() => setShowExplanation(!showExplanation)}
            className="text-amber-DEFAULT text-xs font-mono hover:text-amber-light transition-colors flex items-center gap-1.5"
          >
            <span>{showExplanation ? "▼" : "▶"}</span>
            {showExplanation ? "Hide" : "Show"} explanation
          </button>
          {showExplanation && (
            <div className="mt-3 p-4 rounded-xl bg-amber-DEFAULT/5 border border-amber-DEFAULT/15">
              <p className="text-paper/70 text-sm font-body leading-relaxed">
                <span className="text-amber-DEFAULT font-semibold font-mono text-xs uppercase tracking-wider block mb-1.5">
                  Solution
                </span>
                {question.explanation}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

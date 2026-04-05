"use client";

import { useState, useEffect } from "react";

interface Props {
  totalQuestions: number;
}

export default function ScoreTracker({ totalQuestions }: Props) {
  const [answered, setAnswered] = useState(0);
  const [correct, setCorrect] = useState(0);

  // Listen for custom events dispatched by QuestionCards
  useEffect(() => {
    const handler = (e: CustomEvent<{ correct: boolean }>) => {
      setAnswered((a) => a + 1);
      if (e.detail.correct) setCorrect((c) => c + 1);
    };
    window.addEventListener("jee:answer" as any, handler);
    return () => window.removeEventListener("jee:answer" as any, handler);
  }, []);

  const pct = answered > 0 ? Math.round((correct / answered) * 100) : 0;
  const remaining = totalQuestions - answered;

  return (
    <div className="glass rounded-2xl border border-white/7 p-5 sticky top-4">
      <p className="text-paper/40 text-xs font-mono uppercase tracking-widest mb-4">
        Progress
      </p>

      {/* Ring indicator */}
      <div className="flex items-center gap-4 mb-5">
        <div className="relative w-16 h-16">
          <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
            <circle
              cx="32"
              cy="32"
              r="28"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="5"
            />
            <circle
              cx="32"
              cy="32"
              r="28"
              fill="none"
              stroke="#E8A020"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 28}`}
              strokeDashoffset={`${2 * Math.PI * 28 * (1 - answered / totalQuestions)}`}
              style={{ transition: "stroke-dashoffset 0.5s ease" }}
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-paper font-mono text-sm font-bold">
            {answered}/{totalQuestions}
          </span>
        </div>
        <div>
          <p className="text-paper font-display font-bold text-2xl">
            {correct}
            <span className="text-paper/30 text-base font-body font-normal">
              /{answered || "—"}
            </span>
          </p>
          <p className="text-paper/40 text-xs font-mono">Correct</p>
        </div>
      </div>

      {/* Metrics */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-paper/40 text-xs font-mono">Accuracy</span>
          <span
            className={`text-xs font-mono font-bold ${pct >= 70 ? "text-signal-green" : pct >= 40 ? "text-amber-DEFAULT" : "text-signal-red"}`}
          >
            {answered > 0 ? `${pct}%` : "—"}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-paper/40 text-xs font-mono">Remaining</span>
          <span className="text-paper/60 text-xs font-mono">{remaining}</span>
        </div>
      </div>

      {answered === totalQuestions && (
        <div className="mt-4 pt-4 border-t border-white/8 text-center">
          <p className="text-amber-DEFAULT font-mono text-xs font-bold mb-1">
            🎉 Test Complete!
          </p>
          <p className="text-paper/50 text-xs font-body">
            {pct >= 70
              ? "Outstanding performance!"
              : pct >= 50
                ? "Good effort, keep going!"
                : "Review the explanations and retry."}
          </p>
        </div>
      )}
    </div>
  );
}

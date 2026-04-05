"use client";

import { useState } from "react";
import { questions } from "@/data/questions";
import QuestionCard from "@/components/QuestionCard";
import SubjectFilter from "@/components/SubjectFilter";

type Subject = "All" | "Physics" | "Chemistry" | "Mathematics";

export default function DashboardClient() {
  const [activeSubject, setActiveSubject] = useState<Subject>("All");

  const counts = {
    All: questions.length,
    Physics: questions.filter((q) => q.subject === "Physics").length,
    Chemistry: questions.filter((q) => q.subject === "Chemistry").length,
    Mathematics: questions.filter((q) => q.subject === "Mathematics").length,
  };

  const filtered =
    activeSubject === "All"
      ? questions
      : questions.filter((q) => q.subject === activeSubject);

  return (
    <>
      <SubjectFilter
        active={activeSubject}
        onChange={setActiveSubject}
        counts={counts}
      />
      <p className="text-paper/30 text-xs font-mono mt-2">
        Showing {filtered.length} question{filtered.length !== 1 ? "s" : ""}
      </p>

      <div className="mt-6 flex flex-col gap-5">
        {filtered.map((q, i) => (
          <QuestionCard key={q.id} question={q} index={i} />
        ))}
      </div>
    </>
  );
}

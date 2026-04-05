"use client";

type Subject = "All" | "Physics" | "Chemistry" | "Mathematics";

interface Props {
  active: Subject;
  onChange: (s: Subject) => void;
  counts: Record<Subject, number>;
}

const subjects: Subject[] = ["All", "Physics", "Chemistry", "Mathematics"];

const activeClass: Record<Subject, string> = {
  All: "bg-amber-DEFAULT text-ink",
  Physics: "bg-blue-500 text-white",
  Chemistry: "bg-emerald-500 text-white",
  Mathematics: "bg-amber-DEFAULT text-ink",
};

const inactiveClass: Record<Subject, string> = {
  All: "glass text-paper/60 hover:text-paper border-white/8",
  Physics: "glass text-blue-400/70 hover:text-blue-400 border-blue-500/15",
  Chemistry:
    "glass text-emerald-400/70 hover:text-emerald-400 border-emerald-500/15",
  Mathematics:
    "glass text-amber-DEFAULT/70 hover:text-amber-DEFAULT border-amber-DEFAULT/15",
};

export default function SubjectFilter({ active, onChange, counts }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {subjects.map((s) => (
        <button
          key={s}
          onClick={() => onChange(s)}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold border transition-all duration-200 ${
            active === s ? activeClass[s] : inactiveClass[s]
          }`}
        >
          {s}
          <span
            className={`text-[10px] px-1.5 py-0.5 rounded-full ${active === s ? "bg-black/20" : "bg-white/8"}`}
          >
            {counts[s]}
          </span>
        </button>
      ))}
    </div>
  );
}

import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-ink grid-bg relative overflow-hidden flex flex-col">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute top-[-10%] left-[10%] w-[500px] h-[500px] rounded-full bg-gold opacity-[0.06] blur-[120px]" />
      <div className="pointer-events-none absolute bottom-[-10%] right-[5%] w-[400px] h-[400px] rounded-full bg-ember opacity-[0.07] blur-[100px]" />
      <div className="pointer-events-none absolute top-[40%] left-[50%] w-[300px] h-[300px] rounded-full bg-sky opacity-[0.04] blur-[80px]" />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-white/[0.05]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-gold flex items-center justify-center">
            <span className="font-display font-black text-ink text-sm">J</span>
          </div>
          <span className="font-mono text-chalk-dim text-sm tracking-widest uppercase">
            JEE Prep
          </span>
        </div>
        <div className="flex items-center gap-6">
          <span className="font-mono text-xs text-chalk-dim/50 hidden sm:block">
            2026 Session
          </span>
          <Link
            href="/dashboard"
            className="font-mono text-xs text-gold border border-gold/30 px-4 py-2 rounded hover:bg-gold hover:text-ink transition-all duration-200"
          >
            Start Practice →
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        {/* Tag */}
        <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 rounded-full px-4 py-1.5 mb-10 animate-fade-in">
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse2" />
          <span className="font-mono text-xs text-gold tracking-widest uppercase">
            JEE Main + Advanced 2026
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-display font-black text-5xl sm:text-7xl lg:text-8xl leading-[0.9] tracking-tight max-w-4xl mx-auto mb-6 opacity-0-init animate-fade-up delay-100">
          <span className="text-chalk">Crack JEE.</span>
          <br />
          <span className="shimmer-text">Question by Question.</span>
        </h1>

        {/* Subheadline */}
        <p className="font-body text-chalk-dim text-lg sm:text-xl max-w-xl mx-auto mb-12 leading-relaxed opacity-0-init animate-fade-up delay-200">
          10,000+ curated questions across Physics, Chemistry & Mathematics —
          built for serious JEE aspirants who refuse to settle.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center gap-4 opacity-0-init animate-fade-up delay-300">
          <Link
            href="/dashboard"
            className="group relative inline-flex items-center gap-3 bg-gold text-ink font-mono font-medium text-sm px-8 py-4 rounded-lg hover:bg-gold-dim transition-all duration-200 gold-glow overflow-hidden"
          >
            <span className="relative z-10">Begin Mock Test</span>
            <span className="relative z-10 group-hover:translate-x-1 transition-transform duration-200">
              →
            </span>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-200" />
          </Link>
          <button className="font-mono text-sm text-chalk-dim hover:text-chalk border border-white/10 hover:border-white/20 px-8 py-4 rounded-lg transition-all duration-200">
            View Syllabus ↗
          </button>
        </div>

        {/* Stats row */}
        <div className="mt-20 flex flex-wrap justify-center gap-8 sm:gap-16 opacity-0-init animate-fade-up delay-400">
          {[
            { value: "10K+", label: "Questions" },
            { value: "3", label: "Subjects" },
            { value: "99%ile", label: "Achievable" },
            { value: "Free", label: "Always" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display font-bold text-3xl text-gold">
                {stat.value}
              </div>
              <div className="font-mono text-xs text-chalk-dim/60 tracking-widest uppercase mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subject cards bottom strip */}
      <div className="relative z-10 border-t border-white/[0.05] px-6 py-8">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-4">
          {[
            {
              label: "Physics",
              icon: "⚛",
              color: "sky",
              desc: "Mechanics · Optics · EMF",
            },
            {
              label: "Chemistry",
              icon: "⬡",
              color: "gold",
              desc: "Organic · Inorganic · Physical",
            },
            {
              label: "Mathematics",
              icon: "∑",
              color: "ember",
              desc: "Calculus · Algebra · Geometry",
            },
          ].map((s) => (
            <div
              key={s.label}
              className="bg-ink-soft border border-white/[0.06] rounded-xl p-4 hover:border-white/20 transition-all duration-300 cursor-default"
            >
              <div className="text-2xl mb-2">{s.icon}</div>
              <div className="font-display font-bold text-chalk text-sm">
                {s.label}
              </div>
              <div className="font-mono text-[10px] text-chalk-dim/50 mt-1">
                {s.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

function ATSScoreCard({ atsScore, skillMatchScore, semanticSimilarityScore }) {
  const score = Number.isFinite(atsScore) ? atsScore : 0;

  return (
    <section className="glass-panel rounded-[2rem] p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-slate-400">ATS Score</p>
          <h3 className="mt-2 text-5xl font-bold text-white">{Math.round(score)}%</h3>
        </div>
        <div className="rounded-full border border-teal-400/25 bg-teal-400/10 px-4 py-2 text-sm text-teal-300">
          Weighted by skill match + semantic fit
        </div>
      </div>

      <div className="mt-6 h-4 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-teal-400 via-cyan-300 to-accent-300 transition-all duration-700"
          style={{ width: `${Math.min(score, 100)}%` }}
        />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Metric label="Skill Match" value={skillMatchScore} />
        <Metric label="Semantic Similarity" value={semanticSimilarityScore} />
      </div>
    </section>
  );
}

function Metric({ label, value }) {
  return (
    <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-white">{Math.round(value || 0)}%</p>
    </div>
  );
}

export default ATSScoreCard;

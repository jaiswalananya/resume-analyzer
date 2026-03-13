function SkillsList({ title, skills, tone = "teal" }) {
  const accentClasses =
    tone === "orange"
      ? "border-accent-300/20 bg-accent-300/10 text-accent-300"
      : "border-teal-400/20 bg-teal-400/10 text-teal-300";

  return (
    <section className="glass-panel rounded-[2rem] p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-xl font-semibold text-white">{title}</h3>
        <span className="text-sm text-slate-400">{skills.length} skills</span>
      </div>
      <div className="flex flex-wrap gap-3">
        {skills.length > 0 ? (
          skills.map((skill) => (
            <span
              key={skill}
              className={`rounded-full border px-4 py-2 text-sm font-medium ${accentClasses}`}
            >
              {skill}
            </span>
          ))
        ) : (
          <p className="text-sm text-slate-400">No skills detected yet.</p>
        )}
      </div>
    </section>
  );
}

export default SkillsList;

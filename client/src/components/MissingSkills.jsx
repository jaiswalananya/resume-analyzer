function MissingSkills({ skills }) {
  return (
    <section className="glass-panel rounded-[2rem] p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-xl font-semibold text-white">Missing Skills</h3>
        <span className="text-sm text-slate-400">{skills.length} gaps</span>
      </div>
      {skills.length > 0 ? (
        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-rose-300/20 bg-rose-300/10 px-4 py-2 text-sm font-medium text-rose-200"
            >
              {skill}
            </span>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-300">No missing skills detected from the target role.</p>
      )}
    </section>
  );
}

export default MissingSkills;

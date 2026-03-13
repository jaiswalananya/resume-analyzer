function Suggestions({ suggestions }) {
  return (
    <section className="glass-panel rounded-[2rem] p-6">
      <h3 className="text-xl font-semibold text-white">Improvement Suggestions</h3>
      {suggestions.length > 0 ? (
        <ul className="mt-4 space-y-3">
          {suggestions.map((suggestion) => (
            <li
              key={suggestion}
              className="rounded-[1.25rem] border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200"
            >
              {suggestion}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm text-slate-300">Suggestions will appear after analysis.</p>
      )}
    </section>
  );
}

export default Suggestions;

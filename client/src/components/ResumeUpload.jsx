import { useRef } from "react";

function ResumeUpload({
  file,
  jobDescription,
  loading,
  onFileSelect,
  onJobDescriptionChange,
  onAnalyze
}) {
  const inputRef = useRef(null);

  const handleDrop = (event) => {
    event.preventDefault();
    const droppedFile = event.dataTransfer.files?.[0];
    if (droppedFile) {
      onFileSelect(droppedFile);
    }
  };

  return (
    <section className="glass-panel grid-overlay rounded-[2rem] p-6 sm:p-8">
      <div className="mb-6 flex flex-col gap-2">
        <p className="text-sm uppercase tracking-[0.3em] text-teal-400">Resume Analysis</p>
        <h2 className="font-serif text-3xl text-white sm:text-4xl">Upload a PDF and test ATS fit</h2>
        <p className="max-w-2xl text-sm text-slate-300 sm:text-base">
          Drag in a resume, paste the job description, and compare technical fit with AI-assisted
          scoring.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleDrop}
          className="group rounded-[1.75rem] border border-dashed border-white/20 bg-white/5 p-8 text-left transition hover:border-accent-300 hover:bg-white/8"
        >
          <input
            ref={inputRef}
            type="file"
            accept="application/pdf,.pdf"
            className="hidden"
            onChange={(event) => onFileSelect(event.target.files?.[0])}
          />
          <div className="mb-4 inline-flex rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs uppercase tracking-[0.3em] text-slate-300">
            PDF only
          </div>
          <p className="text-xl font-semibold text-white">
            {file ? file.name : "Drop your resume here"}
          </p>
          <p className="mt-3 text-sm text-slate-300">
            Max size 5MB. The backend validates file type and rejects non-PDF uploads.
          </p>
          <p className="mt-6 text-sm font-medium text-accent-300 transition group-hover:text-white">
            Click to browse
          </p>
        </button>

        <div className="rounded-[1.75rem] border border-white/10 bg-black/15 p-5">
          <label htmlFor="job-description" className="mb-3 block text-sm font-medium text-slate-200">
            Job Description
          </label>
          <textarea
            id="job-description"
            value={jobDescription}
            onChange={(event) => onJobDescriptionChange(event.target.value)}
            className="h-64 w-full rounded-[1.25rem] border border-white/10 bg-ink-950/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-accent-300"
            placeholder="Paste the target job description here..."
          />
          <button
            type="button"
            onClick={onAnalyze}
            disabled={loading}
            className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-accent-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Analyzing..." : "Analyze Resume"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default ResumeUpload;

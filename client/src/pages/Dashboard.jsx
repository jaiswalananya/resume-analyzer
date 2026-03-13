import { useState } from "react";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip
} from "chart.js";
import ResumeUpload from "../components/ResumeUpload.jsx";
import ATSScoreCard from "../components/ATSScoreCard.jsx";
import SkillsList from "../components/SkillsList.jsx";
import MissingSkills from "../components/MissingSkills.jsx";
import Suggestions from "../components/Suggestions.jsx";
import { analyzeResume } from "../api/analyzeApi.js";

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Legend, Tooltip);

const initialResult = {
  atsScore: 0,
  skillMatchScore: 0,
  semanticSimilarityScore: 0,
  matchedSkills: [],
  missingSkills: [],
  resumeSkills: [],
  suggestions: []
};

function Dashboard() {
  const [resumeFile, setResumeFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(initialResult);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileSelect = (file) => {
    if (!file) {
      return;
    }

    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setError("Please upload a PDF file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("PDF size must be 5MB or less.");
      return;
    }

    setError("");
    setResumeFile(file);
  };

  const handleAnalyze = async () => {
    if (!resumeFile) {
      setError("Select a resume PDF first.");
      return;
    }

    if (!jobDescription.trim()) {
      setError("Paste the target job description.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      const response = await analyzeResume({ resumeFile, jobDescription });
      setResult(response);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Analysis failed. Check the backend server.");
    } finally {
      setLoading(false);
    }
  };

  const doughnutData = {
    labels: ["Matched", "Missing"],
    datasets: [
      {
        data: [result.matchedSkills.length, Math.max(result.missingSkills.length, 1)],
        backgroundColor: ["#2dd4bf", "#fb7185"],
        borderColor: "rgba(255,255,255,0.08)",
        borderWidth: 1
      }
    ]
  };

  const barData = {
    labels: ["Skill Match", "Similarity"],
    datasets: [
      {
        label: "Score",
        data: [result.skillMatchScore, result.semanticSimilarityScore],
        backgroundColor: ["#f97316", "#2dd4bf"],
        borderRadius: 12
      }
    ]
  };

  return (
    <main className="min-h-screen px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <header className="flex flex-col gap-4">
          <span className="w-fit rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-slate-300">
            Full-Stack AI Resume Analyzer
          </span>
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="font-serif text-5xl leading-tight text-white sm:text-6xl">
                Measure resume fit before the ATS does.
              </h1>
              <p className="mt-3 max-w-3xl text-base text-slate-300 sm:text-lg">
                Compare a PDF resume to a job description, score the match, surface missing skills,
                and expose where the document needs stronger evidence.
              </p>
            </div>
          </div>
        </header>

        <ResumeUpload
          file={resumeFile}
          jobDescription={jobDescription}
          loading={loading}
          onFileSelect={handleFileSelect}
          onJobDescriptionChange={setJobDescription}
          onAnalyze={handleAnalyze}
        />

        {error ? (
          <div className="rounded-[1.5rem] border border-rose-300/20 bg-rose-400/10 px-5 py-4 text-sm text-rose-100">
            {error}
          </div>
        ) : null}

        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <ATSScoreCard
            atsScore={result.atsScore}
            skillMatchScore={result.skillMatchScore}
            semanticSimilarityScore={result.semanticSimilarityScore}
          />

          <section className="glass-panel rounded-[2rem] p-6">
            <h3 className="text-xl font-semibold text-white">Comparison Charts</h3>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
                <Doughnut
                  data={doughnutData}
                  options={{
                    plugins: {
                      legend: {
                        labels: {
                          color: "#e2e8f0"
                        }
                      }
                    }
                  }}
                />
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
                <Bar
                  data={barData}
                  options={{
                    responsive: true,
                    plugins: {
                      legend: {
                        display: false
                      }
                    },
                    scales: {
                      x: {
                        ticks: {
                          color: "#cbd5e1"
                        },
                        grid: {
                          color: "rgba(255,255,255,0.08)"
                        }
                      },
                      y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                          color: "#cbd5e1"
                        },
                        grid: {
                          color: "rgba(255,255,255,0.08)"
                        }
                      }
                    }
                  }}
                />
              </div>
            </div>
          </section>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <SkillsList title="Extracted Resume Skills" skills={result.resumeSkills} />
          <SkillsList title="Matched Skills" skills={result.matchedSkills} tone="orange" />
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <MissingSkills skills={result.missingSkills} />
          <Suggestions suggestions={result.suggestions} />
        </div>
      </div>
    </main>
  );
}

export default Dashboard;

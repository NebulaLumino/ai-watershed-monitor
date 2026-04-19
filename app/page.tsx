"use client";

import { useState } from "react";

const INPUTS_3879 = [
  { id: "watershed_name", label: "Watershed Name / Region", placeholder: "e.g., Mississippi River Basin, Colorado River", type: "text" },
  { id: "watershed_size", label: "Watershed Size (km²)", placeholder: "e.g., 50000", type: "text" },
  { id: "population_served", label: "Population Served", placeholder: "e.g., 500000", type: "text" },
  { id: "climate_zone", label: "Climate Zone", placeholder: "e.g., Temperate, Semi-arid, Tropical monsoon", type: "text" },
  { id: "annual_rainfall", label: "Annual Rainfall (mm)", placeholder: "e.g., 1200", type: "text" },
  { id: "major_water_body", label: "Major Water Bodies", placeholder: "e.g., Main river, 3 major tributaries, 2 reservoirs", type: "text" },
  { id: "agricultural_land", label: "Agricultural Land (%)", placeholder: "e.g., 40", type: "text" },
  { id: "industrial_activity", label: "Industrial Activity", placeholder: "e.g., Heavy industry nearby, Light manufacturing, None", type: "text" },
  { id: "water_quality_issues", label: "Known Water Quality Issues", placeholder: "e.g., Algal blooms, Sediment, Heavy metals", type: "text" },
  { id: "conservation_efforts", label: "Existing Conservation Efforts", placeholder: "e.g., Riparian buffers, Stormwater management", type: "text" },
];

export default function WatershedMonitorPage() {
  const [form, setForm] = useState<Record<string, string>>({});
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  const handleChange = (id: string, value: string) => {
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError("");
    setResult("");
    const inputsStr = INPUTS_3879.map((f) => `${f.label}: ${form[f.id] || "Not provided"}`).join("\n");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inputs: inputsStr }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-gray-100 flex flex-col">
      <header className="border-b border-blue-900/50 px-6 py-5">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-2xl">
            💧
          </div>
          <div>
            <h1 className="text-xl font-bold text-blue-400">AI Watershed Health Monitor</h1>
            <p className="text-xs text-gray-400">Water usage analysis & watershed health report</p>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8 grid md:grid-cols-2 gap-8">
        <section>
          <div className="bg-gray-900/60 border border-blue-900/40 rounded-2xl p-6">
            <h2 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-4">
              🏞️ Watershed Parameters
            </h2>
            <div className="space-y-4">
              {INPUTS_3879.map((field) => (
                <div key={field.id} className="flex flex-col gap-1">
                  <label className="text-xs text-gray-400 font-medium" htmlFor={field.id}>
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    type="text"
                    placeholder={field.placeholder}
                    value={form[field.id] || ""}
                    onChange={(e) => handleChange(field.id, e.target.value)}
                    className="bg-gray-800/80 border border-blue-900/50 rounded-lg px-3 py-2 text-sm text-gray-100 placeholder-gray-600 focus:outline-none focus:border-blue-500/70 focus:ring-1 focus:ring-blue-500/30 transition-all"
                  />
                </div>
              ))}
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full mt-2 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 disabled:text-blue-200 text-white font-semibold py-3 rounded-xl transition-all duration-200 text-sm tracking-wide shadow-lg shadow-blue-900/30"
              >
                {loading ? "⏳ Analyzing Watershed..." : "💧 Generate Watershed Report"}
              </button>
            </div>
          </div>
        </section>

        <section>
          <div className="bg-gray-900/60 border border-blue-900/40 rounded-2xl p-6 h-full flex flex-col">
            <h2 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-4">
              📊 Watershed Health Report
            </h2>
            <div className="flex-1 overflow-auto">
              {error && (
                <div className="text-red-400 text-sm bg-red-900/20 border border-red-800/50 rounded-lg p-4">
                  ❌ {error}
                </div>
              )}
              {loading && !result && (
                <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                  <div className="w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mb-3" />
                  <p className="text-sm">Analyzing watershed health...</p>
                </div>
              )}
              {!loading && !result && !error && (
                <div className="flex flex-col items-center justify-center h-64 text-gray-600">
                  <span className="text-4xl mb-3">🏔️</span>
                  <p className="text-sm text-center">Fill in the watershed details<br />and click &ldquo;Generate Watershed Report&rdquo;</p>
                </div>
              )}
              {result && (
                <div className="text-sm text-gray-200 leading-relaxed whitespace-pre-wrap">
                  {result}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-blue-900/30 px-6 py-4 text-center text-xs text-gray-600">
        Powered by DeepSeek AI · Cycle 127 Environmental AI
      </footer>
    </div>
  );
}

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import { getOutfits, deleteOutfit } from "../api/outfits";

export default function OutfitAnalysis() {
  const [outfits, setOutfits] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getOutfits()
      .then((res) => {
        const list = res.data || [];
        setOutfits(list);
        if (list.length > 0) setSelected(list[0]);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(id) {
    try {
      await deleteOutfit(id);
      const next = outfits.filter((o) => o.id !== id);
      setOutfits(next);
      setSelected(next[0] || null);
    } catch (err) {
      setError(err.message);
    }
  }

  const metrics = selected
    ? [
        { label: "Colour Compatibility", value: Number(selected.color_score || 0), color: "bg-sky-500" },
        { label: "Style Compatibility", value: Number(selected.style_score || 0), color: "bg-indigo-500" },
        { label: "Occasion Suitability", value: Number(selected.occasion_score || 0), color: "bg-purple-500" },
        { label: "Weather Suitability", value: Number(selected.weather_score || 0), color: "bg-amber-400" },
        { label: "Completeness", value: Number(selected.completeness_score || 0), color: "bg-teal-400" },
      ]
    : [];

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Detailed Outfit Analysis</h1>
          <p className="mt-1 text-sm text-gray-400">
            5-factor compatibility breakdown and stylist improvement suggestions
          </p>
        </div>
        <Button as={Link} to="/outfit-builder">
          + Build New Outfit
        </Button>
      </div>

      <Alert>{error}</Alert>

      {loading ? (
        <p className="py-10 text-center text-gray-400">Loading outfit analyses...</p>
      ) : outfits.length === 0 ? (
        <Card className="py-12 text-center">
          <p className="text-gray-400">No saved outfits analyzed yet.</p>
          <Button as={Link} to="/outfit-builder" className="mt-4">
            Create & Analyze Your First Outfit
          </Button>
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              Saved Outfits ({outfits.length})
            </h2>
            {outfits.map((outfit) => (
              <div
                key={outfit.id}
                onClick={() => setSelected(outfit)}
                className={`cursor-pointer rounded-2xl border p-4 transition ${
                  selected?.id === outfit.id
                    ? "border-purple-500 bg-purple-600/15"
                    : "border-white/10 bg-[#11131d] hover:border-white/25"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-white">{outfit.name}</h3>
                  <span className="rounded-full bg-purple-500/20 px-2.5 py-0.5 text-xs font-bold text-purple-300">
                    {outfit.overall_score}/10
                  </span>
                </div>
                <p className="mt-1 text-xs text-gray-400">
                  {outfit.occasion} · {outfit.weather}
                </p>
              </div>
            ))}
          </div>

          {selected && (
            <div className="space-y-6 lg:col-span-2">
              <Card>
                <div className="flex flex-wrap items-center justify-between gap-6">
                  <div className="flex items-center gap-5">
                    <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full border-4 border-purple-500 bg-[#09090f]">
                      <span className="text-2xl font-bold text-white">
                        {selected.overall_score}
                      </span>
                      <span className="text-xs text-gray-400">/ 10</span>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-purple-400">
                        {selected.occasion} · {selected.weather}
                      </p>
                      <h2 className="mt-1 text-2xl font-bold text-white">{selected.name}</h2>
                      <p className="mt-1 text-sm text-gray-300">{selected.feedback}</p>
                    </div>
                  </div>
                  <Button
                    variant="danger"
                    className="py-2 text-xs"
                    onClick={() => handleDelete(selected.id)}
                  >
                    Delete Outfit
                  </Button>
                </div>

                {Array.isArray(selected.items) && selected.items.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                    {selected.items.map((item) => (
                      <span
                        key={item.id}
                        className="rounded-full border border-white/10 bg-[#09090f] px-3 py-1 text-xs text-gray-300"
                      >
                        {item.name} ({item.category})
                      </span>
                    ))}
                  </div>
                )}
              </Card>

              <Card>
                <h3 className="mb-5 text-lg font-semibold text-white">
                  Compatibility Bar Chart
                </h3>
                <div className="space-y-4">
                  {metrics.map((m) => (
                    <div key={m.label}>
                      <div className="mb-1.5 flex justify-between text-sm">
                        <span className="text-gray-300">{m.label}</span>
                        <span className="font-semibold text-white">{m.value}/10</span>
                      </div>
                      <div className="h-3 overflow-hidden rounded-full bg-[#09090f]">
                        <div
                          className={`h-full rounded-full ${m.color}`}
                          style={{ width: `${Math.min(100, m.value * 10)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card>
                <h3 className="mb-3 text-lg font-semibold text-white">
                  Stylist Recommendations
                </h3>
                <ul className="space-y-2.5 text-sm text-gray-300">
                  {(selected.suggestions || []).map((tip, idx) => (
                    <li
                      key={idx}
                      className="rounded-xl border border-white/10 bg-[#09090f] px-4 py-3"
                    >
                      {tip}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

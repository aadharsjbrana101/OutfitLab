import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Alert from "../components/ui/Alert";
import { getClothing } from "../api/clothing";
import { analyzeOutfit, saveOutfit } from "../api/outfits";

const OCCASIONS = ["Casual", "College", "Office", "Formal", "Party", "Sports", "Outdoor"];
const WEATHERS = ["Mild", "Hot", "Cold", "Rainy"];

export default function OutfitBuilder() {
  const navigate = useNavigate();
  const [wardrobe, setWardrobe] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [outfitName, setOutfitName] = useState("");
  const [occasion, setOccasion] = useState("Casual");
  const [weather, setWeather] = useState("Mild");
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getClothing()
      .then((res) => setWardrobe(res.data || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  function toggleItem(id) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  async function handleAnalyze() {
    if (selectedIds.length === 0) {
      setError("Please select at least one clothing item first.");
      return;
    }
    try {
      setError("");
      setSubmitting(true);
      const res = await analyzeOutfit({ itemIds: selectedIds, occasion, weather });
      setPreview(res.data.analysis);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSave() {
    if (!outfitName.trim() || outfitName.trim().length < 2) {
      setError("Please enter an outfit name (at least 2 characters).");
      return;
    }
    if (selectedIds.length === 0) {
      setError("Please select at least one clothing item.");
      return;
    }
    try {
      setError("");
      setSubmitting(true);
      await saveOutfit({
        name: outfitName.trim(),
        itemIds: selectedIds,
        occasion,
        weather,
      });
      navigate("/analysis");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Build Your Outfit</h1>
          <p className="mt-1 text-sm text-gray-400">
            Select clothing items, set occasion and weather, and evaluate compatibility.
          </p>
        </div>
        <Button onClick={handleSave} disabled={submitting} variant="outline">
          Save Outfit
        </Button>
      </div>

      <Alert>{error}</Alert>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
            Select Wardrobe Items ({selectedIds.length} selected)
          </h2>

          {loading ? (
            <p className="text-gray-400">Loading wardrobe items...</p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {wardrobe.map((item) => {
                const selected = selectedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    className={`flex items-center justify-between rounded-2xl border p-4 text-left transition ${
                      selected
                        ? "border-purple-500 bg-purple-600/15"
                        : "border-white/10 bg-[#11131d] hover:border-white/25"
                    }`}
                  >
                    <div>
                      <p className="text-xs font-semibold text-purple-300">{item.category}</p>
                      <p className="mt-0.5 font-semibold text-white">{item.name}</p>
                      <p className="mt-0.5 text-xs text-gray-400">
                        {item.color} · {item.style}
                      </p>
                    </div>
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                        selected ? "bg-purple-600 text-white" : "border border-white/20 text-gray-500"
                      }`}
                    >
                      {selected ? "✓" : "+"}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="space-y-5 rounded-2xl border border-white/10 bg-[#11131d] p-6">
          <h2 className="text-lg font-semibold text-white">Outfit Settings</h2>

          <Input
            id="outfit-name"
            label="Outfit Name"
            placeholder="e.g., Campus Casual Look"
            value={outfitName}
            onChange={(e) => setOutfitName(e.target.value)}
          />

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Occasion
            </label>
            <select
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#09090f] px-4 py-3 text-sm text-white outline-none focus:border-purple-500"
            >
              {OCCASIONS.map((occ) => (
                <option key={occ} value={occ}>
                  {occ}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Weather Condition
            </label>
            <select
              value={weather}
              onChange={(e) => setWeather(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#09090f] px-4 py-3 text-sm text-white outline-none focus:border-purple-500"
            >
              {WEATHERS.map((w) => (
                <option key={w} value={w}>
                  {w}
                </option>
              ))}
            </select>
          </div>

          <Button onClick={handleAnalyze} disabled={submitting} className="w-full py-3">
            {submitting ? "Analyzing..." : "Analyze Outfit"}
          </Button>

          {preview && (
            <div className="rounded-xl border border-purple-500/30 bg-purple-600/10 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-purple-300">{preview.verdict}</span>
                <span className="text-2xl font-bold text-white">{preview.overallScore}/10</span>
              </div>
              <p className="mt-2 text-xs text-gray-300">{preview.feedback}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

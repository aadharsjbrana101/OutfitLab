import { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";
import Alert from "../ui/Alert";
import { validateClothing } from "../../utils/validators";

const DEFAULT_CATEGORIES = ["Tops", "Bottoms", "Shoes", "Jackets", "Accessories"];
const STYLES = ["Casual", "Formal", "Smart Casual", "Streetwear", "Sports"];
const SEASONS = ["All-Season", "Summer", "Winter", "Mild", "Rainy"];

export default function ClothingForm({
  initial = null,
  categories = DEFAULT_CATEGORIES,
  title = "Add Clothing Item",
  submitLabel = "Add to Wardrobe",
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState({
    name: initial?.name || "",
    category: initial?.category || categories[0] || "Tops",
    color: initial?.color || "Black",
    style: initial?.style || "Casual",
    season: initial?.season || "All-Season",
    image_url: initial?.image_url || "",
    description: initial?.description || "",
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validation = validateClothing(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    try {
      setServerError("");
      setSaving(true);
      await onSubmit(form);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-[#11131d] p-6 shadow-xl"
    >
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="text-xs text-gray-400 hover:text-white"
          >
            Cancel
          </button>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Input
          id="clothing-name"
          label="Clothing Name"
          name="name"
          placeholder="e.g., Black Oversized T-Shirt"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />

        <div className="mb-4">
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Category
          </label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full rounded-xl border border-white/10 bg-[#11131d] px-4 py-3 text-sm text-white outline-none focus:border-purple-500"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <Input
          id="clothing-color"
          label="Colour"
          name="color"
          placeholder="e.g., Black, White, Blue"
          value={form.color}
          onChange={handleChange}
        />

        <div className="mb-4">
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Style
          </label>
          <select
            name="style"
            value={form.style}
            onChange={handleChange}
            className="w-full rounded-xl border border-white/10 bg-[#11131d] px-4 py-3 text-sm text-white outline-none focus:border-purple-500"
          >
            {STYLES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-4">
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Season
          </label>
          <select
            name="season"
            value={form.season}
            onChange={handleChange}
            className="w-full rounded-xl border border-white/10 bg-[#11131d] px-4 py-3 text-sm text-white outline-none focus:border-purple-500"
          >
            {SEASONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <Input
          id="clothing-image"
          label="Image URL (Optional)"
          name="image_url"
          placeholder="https://..."
          value={form.image_url}
          onChange={handleChange}
        />
      </div>

      <div className="mb-4">
        <label className="mb-2 block text-sm font-medium text-gray-300">
          Description
        </label>
        <textarea
          name="description"
          rows={3}
          placeholder="Notes about fabric, fit, or pairing..."
          value={form.description}
          onChange={handleChange}
          className="w-full rounded-xl border border-white/10 bg-[#11131d] px-4 py-3 text-sm text-white placeholder-gray-500 outline-none focus:border-purple-500"
        />
      </div>

      <Alert>{serverError}</Alert>

      <div className="flex justify-end gap-3">
        {onCancel && (
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={saving}>
          {saving ? "Saving..." : submitLabel}
        </Button>
      </div>
    </form>
  );
}

import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import ClothingForm from "../components/wardrobe/ClothingForm";
import { createClothing } from "../api/clothing";
import { getCategories } from "../api/categories";

export default function AddClothing() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState(["Tops", "Bottoms", "Shoes", "Jackets", "Accessories"]);
  const [previewUrl, setPreviewUrl] = useState("");
  const [aiCleaned, setAiCleaned] = useState(true);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    getCategories({ status: "active" })
      .then((res) => {
        const names = (res.data || []).map((c) => c.name);
        if (names.length > 0) setCategories(names);
      })
      .catch(() => {});
  }, []);

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      setNotice("Image must be under 1.5MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setPreviewUrl(String(reader.result || ""));
    reader.readAsDataURL(file);
  }

  async function handleSubmit(data) {
    await createClothing({
      ...data,
      image_url: data.image_url || previewUrl,
    });
    navigate("/wardrobe");
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link to="/wardrobe" className="text-xs text-purple-400 hover:underline">
            ← Back to My Wardrobe
          </Link>
          <h1 className="mt-1 text-3xl font-bold text-white">Add New Item</h1>
        </div>
      </div>

      <Alert type="info">{notice}</Alert>

      <div className="rounded-2xl border border-white/10 bg-[#11131d] p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-white">
              Clothing Photo & Background Isolation Preview
            </h2>
            <p className="text-xs text-gray-400">
              Upload a JPG/PNG garment image or preview clean studio isolation
            </p>
          </div>
          <label className="cursor-pointer rounded-xl border border-purple-500/50 bg-purple-600/20 px-4 py-2 text-xs font-semibold text-purple-200 hover:bg-purple-600/30">
            Upload Photo
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-[#09090f] p-4 text-center">
            <div className="flex h-48 items-center justify-center overflow-hidden rounded-lg bg-zinc-900">
              {previewUrl ? (
                <img src={previewUrl} alt="Original" className="h-full w-full object-contain" />
              ) : (
                <p className="text-xs text-gray-500">Original Image Preview</p>
              )}
            </div>
            <p className="mt-2 text-xs text-gray-400">Original Image</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#09090f] p-4 text-center">
            <div
              className={`flex h-48 items-center justify-center overflow-hidden rounded-lg ${
                aiCleaned ? "bg-white" : "bg-zinc-950"
              }`}
            >
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Isolated"
                  className="h-full w-full object-contain p-3 drop-shadow-md"
                />
              ) : (
                <p className="text-xs text-gray-500">Studio Isolated Preview</p>
              )}
            </div>
            <div className="mt-2 flex items-center justify-center gap-3 text-xs text-gray-400">
              <span>Clean Studio Background</span>
              <button
                type="button"
                onClick={() => setAiCleaned((v) => !v)}
                className="text-purple-400 hover:underline"
              >
                Toggle {aiCleaned ? "Dark" : "White"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <ClothingForm
        categories={categories}
        title="Item Details"
        submitLabel="Add to Wardrobe"
        onSubmit={handleSubmit}
      />

      <div className="flex justify-end">
        <Button as={Link} to="/wardrobe" variant="ghost">
          Cancel and return
        </Button>
      </div>
    </div>
  );
}

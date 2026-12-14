import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Alert from "../components/ui/Alert";
import ClothingCard from "../components/wardrobe/ClothingCard";
import ClothingForm from "../components/wardrobe/ClothingForm";
import { useDebounce } from "../hooks/useDebounce";
import { useAuth } from "../hooks/useAuth";
import {
  getClothing,
  createClothing,
  updateClothing,
  deleteClothing,
} from "../api/clothing";
import { getCategories } from "../api/categories";

export default function Wardrobe() {
  const { user, isAdmin } = useAuth();
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState(["All", "Tops", "Bottoms", "Shoes", "Jackets", "Accessories"]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 250);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    getCategories({ status: "active" })
      .then((res) => {
        const names = (res.data || []).map((c) => c.name);
        if (names.length > 0) setCategories(["All", ...names]);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    let ignore = false;
    setLoading(true);

    getClothing({ category: activeCategory, search: debouncedSearch.trim() })
      .then((res) => {
        if (ignore) return;
        setItems(res.data || []);
        setError("");
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [activeCategory, debouncedSearch]);

  async function handleCreate(data) {
    const res = await createClothing(data);
    setItems([res.data, ...items]);
    setEditing(null);
    setNotice("Clothing item added to your wardrobe.");
  }

  async function handleUpdate(data) {
    const res = await updateClothing(editing.id, data);
    setItems(items.map((item) => (item.id === res.data.id ? res.data : item)));
    setEditing(null);
    setNotice("Clothing item updated.");
  }

  async function handleDelete(item) {
    setNotice("");
    setError("");
    try {
      await deleteClothing(item.id);
      setItems(items.filter((i) => i.id !== item.id));
      setNotice(`Removed "${item.name}" from wardrobe.`);
    } catch (err) {
      setError(err.message);
    }
  }

  const formCategories = categories.filter((c) => c !== "All");
  const isEditingExisting = Boolean(editing && editing.id);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">My Wardrobe</h1>
          <p className="mt-1 text-sm text-gray-400">
            {items.length} clothing item{items.length === 1 ? "" : "s"} shown
          </p>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" onClick={() => setEditing({})}>
            Quick Add
          </Button>
          <Button as={Link} to="/wardrobe/add">
            + Add Clothing
          </Button>
        </div>
      </div>

      <Alert type="success">{notice}</Alert>
      <Alert>{error}</Alert>

      {editing && (
        <ClothingForm
          key={editing.id ?? "new"}
          initial={isEditingExisting ? editing : null}
          categories={formCategories}
          title={isEditingExisting ? "Edit Clothing Item" : "Add Clothing Item"}
          submitLabel={isEditingExisting ? "Save Changes" : "Add to Wardrobe"}
          onSubmit={isEditingExisting ? handleUpdate : handleCreate}
          onCancel={() => setEditing(null)}
        />
      )}

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium ${
                activeCategory === cat
                  ? "bg-purple-600 text-white"
                  : "border border-white/10 bg-[#11131d] text-gray-300 hover:border-purple-500/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="w-full md:w-72">
          <Input
            id="wardrobe-search"
            type="search"
            placeholder="Search by name, colour, style..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="mb-0"
          />
        </div>
      </div>

      {loading ? (
        <p className="py-10 text-center text-gray-400">Loading your wardrobe...</p>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#11131d] p-10 text-center">
          <p className="text-gray-400">No clothing items match your current filter.</p>
          <Button as={Link} to="/wardrobe/add" className="mt-4">
            Add Your First Item
          </Button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const canManage = isAdmin || item.user_id === user?.id;
            return (
              <ClothingCard
                key={item.id}
                item={item}
                canManage={canManage}
                onEdit={(selected) => setEditing(selected)}
                onDelete={handleDelete}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

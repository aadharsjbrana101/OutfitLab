import { useEffect, useState } from "react";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Alert from "../components/ui/Alert";
import Card from "../components/ui/Card";
import { useDebounce } from "../hooks/useDebounce";
import { validateCategory } from "../utils/validators";
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../api/categories";

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const debouncedSearch = useDebounce(search, 250);

  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", description: "", status: "active" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    getCategories({ search: debouncedSearch.trim(), status: statusFilter })
      .then((res) => {
        if (!ignore) {
          setCategories(res.data || []);
          setError("");
        }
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
  }, [debouncedSearch, statusFilter]);

  function openNew() {
    setEditing({});
    setForm({ name: "", description: "", status: "active" });
    setFieldErrors({});
  }

  function openEdit(cat) {
    setEditing(cat);
    setForm({ name: cat.name, description: cat.description || "", status: cat.status || "active" });
    setFieldErrors({});
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validateCategory(form);
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) return;

    try {
      setError("");
      if (editing?.id) {
        const res = await updateCategory(editing.id, form);
        setCategories(categories.map((c) => (c.id === res.data.id ? { ...c, ...res.data } : c)));
        setNotice("Category updated successfully.");
      } else {
        const res = await createCategory(form);
        setCategories([...categories, { ...res.data, item_count: 0 }]);
        setNotice("Category created successfully.");
      }
      setEditing(null);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(cat) {
    try {
      setError("");
      await deleteCategory(cat.id);
      setCategories(categories.filter((c) => c.id !== cat.id));
      setNotice(`Category "${cat.name}" deleted.`);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-purple-400">
            ADMIN / CATEGORIES
          </p>
          <h1 className="mt-1 text-3xl font-bold text-white">Manage Categories</h1>
          <p className="mt-1 text-sm text-gray-400">
            Organise the shared clothing taxonomy used across OutfitLab
          </p>
        </div>
        <Button onClick={openNew}>+ Add Category</Button>
      </div>

      <Alert type="success">{notice}</Alert>
      <Alert>{error}</Alert>

      {editing && (
        <Card>
          <h2 className="mb-4 text-lg font-semibold text-white">
            {editing.id ? "Edit Category" : "Create Category"}
          </h2>
          <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-3">
            <Input
              id="cat-name"
              label="Category Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              error={fieldErrors.name}
            />
            <Input
              id="cat-desc"
              label="Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
            <div className="mb-4">
              <label className="mb-2 block text-sm font-medium text-gray-300">Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#11131d] px-4 py-3 text-sm text-white outline-none focus:border-purple-500"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <div className="flex justify-end gap-3 md:col-span-3">
              <Button variant="outline" onClick={() => setEditing(null)}>
                Cancel
              </Button>
              <Button type="submit">{editing.id ? "Save Changes" : "Create Category"}</Button>
            </div>
          </form>
        </Card>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <Input
            id="cat-search"
            type="search"
            placeholder="Search categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="mb-0"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-11 rounded-xl border border-white/10 bg-[#11131d] px-4 text-sm text-white outline-none"
        >
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      <Card className="overflow-x-auto p-0">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/10 text-xs uppercase text-gray-400">
            <tr>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Description</th>
              <th className="px-6 py-4">Items</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {loading ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-gray-400">
                  Loading categories...
                </td>
              </tr>
            ) : (
              categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-white/5">
                  <td className="px-6 py-4 font-semibold text-white">{cat.name}</td>
                  <td className="px-6 py-4 text-gray-400">{cat.description}</td>
                  <td className="px-6 py-4 text-gray-300">{cat.item_count ?? 0}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs capitalize ${
                        cat.status === "active"
                          ? "bg-emerald-500/15 text-emerald-300"
                          : "bg-zinc-700/40 text-gray-400"
                      }`}
                    >
                      {cat.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="inline-flex gap-2">
                      <Button variant="outline" className="px-3 py-1.5 text-xs" onClick={() => openEdit(cat)}>
                        Edit
                      </Button>
                      <Button variant="danger" className="px-3 py-1.5 text-xs" onClick={() => handleDelete(cat)}>
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

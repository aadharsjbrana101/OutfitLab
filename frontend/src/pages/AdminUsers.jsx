import { useEffect, useState } from "react";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Alert from "../components/ui/Alert";
import Card from "../components/ui/Card";
import { useDebounce } from "../hooks/useDebounce";
import { getUsers, updateUser, deleteUser } from "../api/users";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const debouncedSearch = useDebounce(search, 250);

  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", role: "user", status: "active" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    getUsers({
      search: debouncedSearch.trim(),
      role: roleFilter,
      status: statusFilter,
    })
      .then((res) => {
        if (!ignore) {
          setUsers(res.data || []);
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
  }, [debouncedSearch, roleFilter, statusFilter]);

  function openEdit(user) {
    setEditing(user);
    setForm({
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status || "active",
    });
  }

  async function handleSave(e) {
    e.preventDefault();
    try {
      setError("");
      const res = await updateUser(editing.id, form);
      setUsers(users.map((u) => (u.id === res.data.id ? res.data : u)));
      setEditing(null);
      setNotice(`Updated account "${res.data.name}".`);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(user) {
    try {
      setError("");
      await deleteUser(user.id);
      setUsers(users.filter((u) => u.id !== user.id));
      setNotice(`Deleted account "${user.name}".`);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-purple-400">
          ADMIN / USERS
        </p>
        <h1 className="mt-1 text-3xl font-bold text-white">Manage Users</h1>
        <p className="mt-1 text-sm text-gray-400">
          Manage registered accounts, roles, and access status across OutfitLab
        </p>
      </div>

      <Alert type="success">{notice}</Alert>
      <Alert>{error}</Alert>

      {editing && (
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">Edit User: {editing.name}</h2>
              <p className="text-xs text-gray-400">
                USR-{String(editing.id).padStart(4, "0")} · Joined{" "}
                {new Date(editing.created_at).toLocaleDateString()}
              </p>
            </div>
            <Button variant="ghost" onClick={() => setEditing(null)}>
              Close
            </Button>
          </div>
          <form onSubmit={handleSave} className="grid gap-4 md:grid-cols-2">
            <Input
              id="edit-user-name"
              label="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <Input
              id="edit-user-email"
              label="Email Address"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <div className="mb-4">
              <label className="mb-2 block text-sm font-medium text-gray-300">Role</label>
              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#11131d] px-4 py-3 text-sm text-white outline-none focus:border-purple-500"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="mb-2 block text-sm font-medium text-gray-300">Account Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#11131d] px-4 py-3 text-sm text-white outline-none focus:border-purple-500"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <div className="flex justify-end gap-3 md:col-span-2">
              <Button variant="outline" onClick={() => setEditing(null)}>
                Cancel
              </Button>
              <Button type="submit">Save Changes</Button>
            </div>
          </form>
        </Card>
      )}

      <div className="flex flex-col gap-3 md:flex-row">
        <div className="flex-1">
          <Input
            id="users-search"
            type="search"
            placeholder="Search by name, email, or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="mb-0"
          />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="h-11 rounded-xl border border-white/10 bg-[#11131d] px-4 text-sm text-white outline-none"
        >
          <option value="all">All roles</option>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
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
              <th className="px-6 py-4">User</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Joined</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {loading ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-gray-400">
                  Loading users...
                </td>
              </tr>
            ) : (
              users.map((u) => (
                <tr key={u.id} className="hover:bg-white/5">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-white">{u.name}</p>
                    <p className="text-xs text-gray-400">{u.email}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs capitalize ${
                        u.role === "admin"
                          ? "bg-purple-600/20 text-purple-300"
                          : "bg-white/10 text-gray-300"
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs capitalize ${
                        u.status === "active"
                          ? "bg-emerald-500/15 text-emerald-300"
                          : "bg-zinc-700/40 text-gray-400"
                      }`}
                    >
                      {u.status || "active"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-xs text-gray-400">
                    {new Date(u.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="inline-flex gap-2">
                      <Button variant="outline" className="px-3 py-1.5 text-xs" onClick={() => openEdit(u)}>
                        Edit
                      </Button>
                      <Button variant="danger" className="px-3 py-1.5 text-xs" onClick={() => handleDelete(u)}>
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

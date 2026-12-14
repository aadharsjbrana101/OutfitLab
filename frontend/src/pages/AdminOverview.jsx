import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import { getAdminOverview } from "../api/users";

export default function AdminOverview() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getAdminOverview()
      .then((res) => setData(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="py-12 text-center text-gray-400">Loading admin overview...</p>;
  }

  const totals = data?.totals || { users: 0, clothing: 0, outfits: 0, analyses: 0 };
  const maxCat = Math.max(1, ...(data?.categoryBreakdown || []).map((c) => c.count));

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-purple-400">
            ADMIN / OVERVIEW
          </p>
          <h1 className="mt-1 text-3xl font-bold text-white">Admin Overview</h1>
          <p className="mt-1 text-sm text-gray-400">
            System-wide view of OutfitLab accounts, wardrobe inventory, and analyses
          </p>
        </div>
        <div className="flex gap-3">
          <Button as={Link} to="/admin/users" variant="outline">
            Manage Users
          </Button>
          <Button as={Link} to="/admin/categories">
            Manage Categories
          </Button>
        </div>
      </div>

      <Alert>{error}</Alert>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Registered Users", value: totals.users },
          { label: "Clothing Items", value: totals.clothing },
          { label: "Outfits Created", value: totals.outfits },
          { label: "Outfit Analyses", value: totals.analyses },
        ].map((stat) => (
          <Card key={stat.label}>
            <p className="text-xs text-gray-400">{stat.label}</p>
            <p className="mt-2 text-3xl font-bold text-white">{stat.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-lg font-semibold text-white">
            Inventory by Category
          </h2>
          <div className="space-y-4">
            {(data?.categoryBreakdown || []).map((row) => (
              <div key={row.category}>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="text-gray-300">{row.category}</span>
                  <span className="font-semibold text-purple-300">{row.count} items</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-[#09090f]">
                  <div
                    className="h-full rounded-full bg-purple-500"
                    style={{ width: `${(row.count / maxCat) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Recent Accounts</h2>
            <Link to="/admin/users" className="text-xs text-purple-400 hover:underline">
              View all →
            </Link>
          </div>
          <div className="space-y-3">
            {(data?.recentUsers || []).map((u) => (
              <div
                key={u.id}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-[#09090f] px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-white">{u.name}</p>
                  <p className="text-xs text-gray-400">{u.email}</p>
                </div>
                <span className="rounded-full bg-purple-600/20 px-3 py-1 text-xs capitalize text-purple-300">
                  {u.role}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

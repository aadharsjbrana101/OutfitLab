import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";
import { getClothing } from "../api/clothing";
import { getOutfits } from "../api/outfits";

const quickActions = [
  {
    to: "/wardrobe/add",
    title: "Add Clothes",
    subtitle: "Upload new wardrobe items",
  },
  {
    to: "/outfit-builder",
    title: "Create Outfit",
    subtitle: "Build and rate your look",
  },
  {
    to: "/analysis",
    title: "AI Analysis",
    subtitle: "View compatibility scores & tips",
  },
  {
    to: "/wardrobe",
    title: "View Wardrobe",
    subtitle: "Browse your collection",
  },
];

export default function Dashboard() {
  const { user, isAdmin } = useAuth();
  const [counts, setCounts] = useState({ clothing: 0, outfits: 0 });

  useEffect(() => {
    Promise.allSettled([getClothing(), getOutfits()]).then(([cRes, oRes]) => {
      setCounts({
        clothing: cRes.status === "fulfilled" ? cRes.value.data?.length ?? 0 : 0,
        outfits: oRes.status === "fulfilled" ? oRes.value.data?.length ?? 0 : 0,
      });
    });
  }, []);

  const createdAt = user?.created_at ? new Date(user.created_at) : null;
  const formattedCreatedAt =
    createdAt && !Number.isNaN(createdAt.getTime())
      ? createdAt.toLocaleString()
      : "Unavailable";

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#16192b] via-[#11131d] to-[#0c0d14] p-7 sm:p-10">
        <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-purple-600/20 blur-3xl" />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-purple-400">
              OUTFITLAB HOME
            </p>
            <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              Hello, {user?.name}!
            </h1>
            <p className="mt-2 text-sm text-gray-400">
              Experiment. Match. Discover Your Style.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button as={Link} to="/wardrobe">
                Explore My Wardrobe →
              </Button>
              {isAdmin && (
                <Button as={Link} to="/admin" variant="outline">
                  Open Admin Panel
                </Button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 bg-[#09090f]/80 px-5 py-4 text-center">
              <p className="text-2xl font-bold text-white">{counts.clothing}</p>
              <p className="mt-1 text-xs text-gray-400">Wardrobe Items</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#09090f]/80 px-5 py-4 text-center">
              <p className="text-2xl font-bold text-purple-400">{counts.outfits}</p>
              <p className="mt-1 text-xs text-gray-400">Saved Outfits</p>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-lg font-semibold text-white">Account Overview</h2>
        <div className="grid gap-5 md:grid-cols-3">
          <Card>
            <p className="text-xs uppercase tracking-wider text-gray-400">User Name</p>
            <h3 className="mt-2 text-xl font-semibold text-white">{user?.name}</h3>
            <p className="mt-1 text-xs text-gray-500">{user?.email}</p>
          </Card>

          <Card>
            <p className="text-xs uppercase tracking-wider text-gray-400">User Role</p>
            <h3 className="mt-2 text-xl font-semibold capitalize text-purple-300">
              {user?.role}
            </h3>
            <p className="mt-1 text-xs text-gray-500">
              Status: {user?.status || "active"}
            </p>
          </Card>

          <Card>
            <p className="text-xs uppercase tracking-wider text-gray-400">
              Account Created At
            </p>
            <h3 className="mt-2 text-base font-semibold text-white">
              {formattedCreatedAt}
            </h3>
            <p className="mt-1 text-xs text-gray-500">Verified PostgreSQL record</p>
          </Card>
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-lg font-semibold text-white">Quick Actions</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {quickActions.map((action) => (
            <Link
              key={action.to}
              to={action.to}
              className="group rounded-2xl border border-white/10 bg-[#11131d] p-6 transition hover:border-purple-500/50"
            >
              <h3 className="text-base font-semibold text-white group-hover:text-purple-300">
                {action.title}
              </h3>
              <p className="mt-1 text-sm text-gray-400">{action.subtitle}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";

export default function Profile() {
  const { user, isAdmin } = useAuth();

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">User Profile</h1>
        <p className="mt-1 text-sm text-gray-400">
          Your OutfitLab account details and access level
        </p>
      </div>

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-600 text-2xl font-bold">
              {(user?.name?.[0] || "U").toUpperCase()}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{user?.name}</h2>
              <p className="text-sm text-gray-400">{user?.email}</p>
            </div>
          </div>

          <span className="rounded-full bg-purple-600/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-purple-300">
            {user?.role}
          </span>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div>
            <p className="text-xs text-gray-400">User ID</p>
            <p className="mt-1 font-semibold text-white">USR-{String(user?.id || 0).padStart(4, "0")}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Account Status</p>
            <p className="mt-1 font-semibold capitalize text-emerald-400">{user?.status || "active"}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Member Since</p>
            <p className="mt-1 font-semibold text-white">
              {user?.created_at ? new Date(user.created_at).toLocaleString() : "Unavailable"}
            </p>
          </div>
        </div>
      </Card>

      {isAdmin && (
        <Card className="flex flex-wrap items-center justify-between gap-4 border-purple-500/30">
          <div>
            <h3 className="text-base font-semibold text-white">Administrator Controls</h3>
            <p className="text-xs text-gray-400">
              Manage platform users, clothing taxonomy categories, and system metrics.
            </p>
          </div>
          <Button as={Link} to="/admin">
            Go to Admin Overview
          </Button>
        </Card>
      )}
    </div>
  );
}

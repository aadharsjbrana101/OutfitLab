import { useNavigate } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  const createdAt = user?.created_at ? new Date(user.created_at) : null;
  const formattedCreatedAt =
    createdAt && !Number.isNaN(createdAt.getTime())
      ? createdAt.toLocaleString()
      : "Unavailable";

  return (
    <Container className="py-12">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-widest text-purple-400">
            OUTFITLAB DASHBOARD
          </p>
          <h1 className="mt-1 text-3xl font-bold text-white">
            Hello, {user?.name}!
          </h1>
          <p className="mt-1 text-sm text-gray-400">
            Experiment. Match. Discover Your Style.
          </p>
        </div>

        <Button variant="outline" onClick={handleLogout}>
          Log out
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <p className="text-xs uppercase tracking-wider text-gray-400">User Name</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">{user?.name}</h2>
          <p className="mt-1 text-xs text-gray-500">{user?.email}</p>
        </Card>

        <Card>
          <p className="text-xs uppercase tracking-wider text-gray-400">User Role</p>
          <h2 className="mt-2 text-2xl font-semibold capitalize text-purple-300">
            {user?.role}
          </h2>
          <p className="mt-1 text-xs text-gray-500">Account status: {user?.status || "active"}</p>
        </Card>

        <Card>
          <p className="text-xs uppercase tracking-wider text-gray-400">
            Account Created At
          </p>
          <h2 className="mt-2 text-lg font-semibold text-white">
            {formattedCreatedAt}
          </h2>
          <p className="mt-1 text-xs text-gray-500">PostgreSQL timestamp</p>
        </Card>
      </div>
    </Container>
  );
}

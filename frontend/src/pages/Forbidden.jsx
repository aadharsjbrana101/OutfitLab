import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";

export default function Forbidden() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-sm font-semibold tracking-wider text-red-400">ERROR 403</p>
      <h1 className="mt-2 text-4xl font-bold text-white">Access Denied</h1>
      <p className="mt-4 max-w-md text-gray-400">
        You do not have permission to access this area. Administrator privileges are required.
      </p>
      <Button as={Link} to="/dashboard" className="mt-8">
        Return to Dashboard
      </Button>
    </Container>
  );
}

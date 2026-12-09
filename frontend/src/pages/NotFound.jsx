import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-sm font-semibold tracking-wider text-purple-400">ERROR 404</p>
      <h1 className="mt-2 text-5xl font-bold text-white">Page Not Found</h1>
      <p className="mt-4 max-w-md text-gray-400">
        The OutfitLab page you are looking for does not exist or has been moved.
      </p>
      <Button as={Link} to="/" className="mt-8">
        Back to Home
      </Button>
    </Container>
  );
}

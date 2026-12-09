import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";

export default function CallToAction() {
  return (
    <section id="contact" className="py-20">
      <Container className="text-center">
        <h2 className="text-3xl font-bold">Ready to organise your style?</h2>
        <p className="mt-4 text-gray-400">
          Start building your digital wardrobe and rating outfits with OutfitLab.
        </p>
        <Button as={Link} to="/register" className="mt-8">
          Get Started Today →
        </Button>
      </Container>
    </section>
  );
}

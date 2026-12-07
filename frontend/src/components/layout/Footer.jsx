import { Link } from "react-router-dom";
import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#09090f] py-8">
      <Container className="flex flex-col items-center justify-between gap-4 text-center md:flex-row">
        <p className="text-sm text-gray-500">
          © 2026 OutfitLab. Smart Wardrobe & Outfit Recommendation System.
        </p>
        <div className="flex gap-6 text-sm text-gray-400">
          <Link to="/terms" className="hover:text-purple-400">
            Terms and Conditions
          </Link>
          <a href="mailto:support@outfitlab.com" className="hover:text-purple-400">
            Contact
          </a>
        </div>
      </Container>
    </footer>
  );
}

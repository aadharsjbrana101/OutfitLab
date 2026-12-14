import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Container from "./Container";
import Button from "../ui/Button";
import { useAuth } from "../../hooks/useAuth";

const links = [
  { label: "Features", href: "/#features" },
  { label: "How it works", href: "/#how" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  function closeMenu() {
    setOpen(false);
  }

  async function handleLogout() {
    await logout();
    closeMenu();
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#09090f]/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-1 text-2xl font-bold text-white">
          <span className="text-purple-400">Outfit</span>
          <span>Lab</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-gray-300 hover:text-purple-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <>
              <Button as={Link} to="/dashboard" variant="ghost">
                Dashboard
              </Button>
              <Button as={Link} to="/wardrobe" variant="ghost">
                Wardrobe
              </Button>
              {isAdmin && (
                <Button as={Link} to="/admin" variant="ghost">
                  Admin
                </Button>
              )}
              <Button variant="outline" onClick={handleLogout}>
                Log out
              </Button>
            </>
          ) : (
            <>
              <Button as={Link} to="/login" variant="ghost">
                Login
              </Button>
              <Button as={Link} to="/register">
                Get Started
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="rounded-lg px-3 py-2 text-sm font-semibold text-gray-200 hover:bg-white/10 md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </Container>

      {open && (
        <div className="border-t border-white/10 bg-[#09090f] px-6 py-5 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className="text-sm text-gray-300 hover:text-purple-400"
              >
                {link.label}
              </a>
            ))}
            {user ? (
              <>
                <Button as={Link} to="/dashboard" variant="outline" onClick={closeMenu}>
                  Dashboard
                </Button>
                <Button as={Link} to="/wardrobe" variant="outline" onClick={closeMenu}>
                  Wardrobe
                </Button>
                {isAdmin && (
                  <Button as={Link} to="/admin" variant="outline" onClick={closeMenu}>
                    Admin
                  </Button>
                )}
                <Button onClick={handleLogout}>Log out</Button>
              </>
            ) : (
              <>
                <Button as={Link} to="/login" variant="outline" onClick={closeMenu}>
                  Login
                </Button>
                <Button as={Link} to="/register" onClick={closeMenu}>
                  Get Started
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

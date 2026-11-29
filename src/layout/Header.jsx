
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Search,
  ShoppingCart,
  Heart,
  Menu,
  X,
  UserRound,
  LogOut,
} from "lucide-react";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Shop", path: "/shop" },
  { label: "About", path: "/about" },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
  { label: "Team", path: "/team" },
  { label: "Pages", path: "/pages" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const updateUser = () => {
      const savedUser = localStorage.getItem("demoUser");

      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch {
          localStorage.removeItem("demoUser");
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    updateUser();
    window.addEventListener("storage", updateUser);

    return () => {
      window.removeEventListener("storage", updateUser);
    };
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("demoUser");
    setUser(null);
    setMenuOpen(false);
  };

  return (
    <header className="relative z-50 flex w-full flex-col bg-white">

      {/* Main Header */}
      <div className="flex w-full items-center justify-between px-6 py-5 md:px-10 lg:px-16">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-tight text-[#252B42]"
        >
          Bandage
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-sm font-bold text-[#737373] transition-colors hover:text-[#23A6F0]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-5 text-[#23A6F0] md:flex">

          <button type="button" aria-label="Search">
            <Search size={20} />
          </button>

          {user ? (
            <>
              <span className="flex items-center gap-2 text-sm font-bold">
                <UserRound size={19} />
                Hello, {user.name}
              </span>

              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-1 text-sm font-bold"
              >
                <LogOut size={18} />
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-2 text-sm font-bold hover:text-[#168bd0]"
            >
              <UserRound size={19} />
              Login / Register
            </Link>
          )}

          <button type="button" aria-label="Shopping cart">
            <ShoppingCart size={20} />
          </button>

          <button type="button" aria-label="Favorites">
            <Heart size={20} />
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-4 text-[#252B42] md:hidden">

          {user && (
            <span className="max-w-[100px] truncate text-sm font-bold text-[#23A6F0]">
              Hello, {user.name}
            </span>
          )}

          <button type="button" aria-label="Search">
            <Search size={22} />
          </button>

          <button type="button" aria-label="Shopping cart">
            <ShoppingCart size={22} />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="flex flex-col items-center gap-7 bg-white px-6 py-8 md:hidden">

          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className="text-xl font-normal text-[#737373] transition-colors hover:text-[#23A6F0]"
            >
              {link.label}
            </Link>
          ))}

          {user ? (
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-2 text-base font-bold text-[#23A6F0]"
            >
              <LogOut size={20} />
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 text-base font-bold text-[#23A6F0]"
            >
              <UserRound size={20} />
              Login / Register
            </Link>
          )}
        </nav>
      )}
    </header>
  );
}

export default Header;

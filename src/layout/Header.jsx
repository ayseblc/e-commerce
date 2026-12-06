
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import md5 from "md5";

import {
  Search,
  ShoppingCart,
  Heart,
  Menu,
  X,
  LogOut,
  UserRound,
  ChevronDown,
} from "lucide-react";

import { setUser } from "../store/client/clientActions";
import { fetchCategories } from "../store/product/productThunks";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
  { label: "Team", path: "/team" },
];

// Erstellt URL-freundliche Kategorie-Namen
const createSlug = (title) => {
  return title
    .toLowerCase()
    .trim()
    .replace(/ı/g, "i")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/\s+/g, "-");
};

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);

  const dispatch = useDispatch();

  const user = useSelector((state) => state.client.user);
  const categories = useSelector((state) => state.product.categories);

  // Kategorien laden, wenn sie noch nicht im Redux Store vorhanden sind
  useEffect(() => {
    if (!categories || categories.length === 0) {
      dispatch(fetchCategories());
    }
  }, [dispatch, categories]);

  // Benutzerinformationen laden
  useEffect(() => {
    const updateUser = () => {
      const savedUser =
        localStorage.getItem("authUser") ||
        sessionStorage.getItem("authUser");

      if (savedUser) {
        try {
          dispatch(setUser(JSON.parse(savedUser)));
        } catch {
          localStorage.removeItem("authToken");
          localStorage.removeItem("authUser");
          sessionStorage.removeItem("authToken");
          sessionStorage.removeItem("authUser");
          dispatch(setUser({}));
        }
      } else {
        dispatch(setUser({}));
      }
    };

    updateUser();

    window.addEventListener("storage", updateUser);
    window.addEventListener("auth-change", updateUser);

    return () => {
      window.removeEventListener("storage", updateUser);
      window.removeEventListener("auth-change", updateUser);
    };
  }, [dispatch]);

  const isLoggedIn = Boolean(user?.email);

  const gravatarUrl = isLoggedIn
    ? `https://www.gravatar.com/avatar/${md5(
        user.email.trim().toLowerCase()
      )}?d=identicon&s=80`
    : "";

  // Kategorien anhand ihres Codes aufteilen
  const womenCategories = categories.filter((category) =>
    category.code?.startsWith("k:")
  );

  const menCategories = categories.filter((category) =>
    category.code?.startsWith("e:")
  );

  // Kategorie-URL erstellen
  const getCategoryPath = (category) => {
    const gender = category.code.startsWith("k:")
      ? "kadin"
      : "erkek";

    const slug = createSlug(category.title);

    return `/shop/${gender}/${slug}/${category.id}`;
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("authUser");

    sessionStorage.removeItem("authToken");
    sessionStorage.removeItem("authUser");

    dispatch(setUser({}));
    setMenuOpen(false);

    window.dispatchEvent(new Event("auth-change"));
  };

  return (
    <header className="relative z-50 flex w-full flex-col bg-white">

      {/* Desktop Header */}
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

          <Link
            to="/"
            className="text-sm font-bold text-[#737373] hover:text-[#23A6F0]"
          >
            Home
          </Link>

          {/* Shop Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setShopDropdownOpen(true)}
            onMouseLeave={() => setShopDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setShopDropdownOpen(!shopDropdownOpen)}
              className="flex items-center gap-1 text-sm font-bold text-[#737373] hover:text-[#23A6F0]"
            >
              Shop
              <ChevronDown size={15} />
            </button>

            {shopDropdownOpen && (
              <div className="absolute left-1/2 top-full z-50 w-[600px] -translate-x-1/2 border-t-2 border-[#23A6F0] bg-white p-8 shadow-xl">

                <div className="grid grid-cols-2 gap-10">

                  {/* Damen */}
                  <div>
                    <h3 className="mb-5 text-base font-bold text-[#252B42]">
                      Kadın
                    </h3>

                    <div className="flex flex-col gap-3">
                      {womenCategories.map((category) => (
                        <Link
                          key={category.id}
                          to={getCategoryPath(category)}
                          onClick={() => setShopDropdownOpen(false)}
                          className="text-sm text-[#737373] hover:text-[#23A6F0]"
                        >
                          {category.title}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Herren */}
                  <div>
                    <h3 className="mb-5 text-base font-bold text-[#252B42]">
                      Erkek
                    </h3>

                    <div className="flex flex-col gap-3">
                      {menCategories.map((category) => (
                        <Link
                          key={category.id}
                          to={getCategoryPath(category)}
                          onClick={() => setShopDropdownOpen(false)}
                          className="text-sm text-[#737373] hover:text-[#23A6F0]"
                        >
                          {category.title}
                        </Link>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            )}
          </div>

          {navLinks.slice(1).map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-sm font-bold text-[#737373] hover:text-[#23A6F0]"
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

          {isLoggedIn ? (
            <>
              <div className="flex items-center gap-2 text-sm font-bold">
                <img
                  src={gravatarUrl}
                  alt="User avatar"
                  className="h-9 w-9 rounded-full"
                />
                <span>Hello, {user.name}</span>
              </div>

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

          {isLoggedIn && (
            <div className="flex items-center gap-2">
              <img
                src={gravatarUrl}
                alt="User avatar"
                className="h-8 w-8 rounded-full"
              />
              <span className="max-w-[100px] truncate text-sm font-bold text-[#23A6F0]">
                {user.name}
              </span>
            </div>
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

      {/* Mobile Menu */}
      {menuOpen && (
        <nav className="flex flex-col items-center gap-6 bg-white px-6 py-8 md:hidden">

          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="text-lg text-[#737373]"
          >
            Home
          </Link>

          {/* Mobile Shop Dropdown */}
          <div className="flex w-full flex-col items-center">
            <button
              type="button"
              onClick={() => setMobileShopOpen(!mobileShopOpen)}
              className="flex items-center gap-2 text-lg text-[#737373]"
            >
              Shop
              <ChevronDown size={17} />
            </button>

            {mobileShopOpen && (
              <div className="mt-5 grid w-full grid-cols-2 gap-6">

                <div>
                  <h3 className="mb-3 font-bold text-[#252B42]">
                    Kadın
                  </h3>

                  {womenCategories.map((category) => (
                    <Link
                      key={category.id}
                      to={getCategoryPath(category)}
                      onClick={() => {
                        setMenuOpen(false);
                        setMobileShopOpen(false);
                      }}
                      className="mb-3 block text-sm text-[#737373] hover:text-[#23A6F0]"
                    >
                      {category.title}
                    </Link>
                  ))}
                </div>

                <div>
                  <h3 className="mb-3 font-bold text-[#252B42]">
                    Erkek
                  </h3>

                  {menCategories.map((category) => (
                    <Link
                      key={category.id}
                      to={getCategoryPath(category)}
                      onClick={() => {
                        setMenuOpen(false);
                        setMobileShopOpen(false);
                      }}
                      className="mb-3 block text-sm text-[#737373] hover:text-[#23A6F0]"
                    >
                      {category.title}
                    </Link>
                  ))}
                </div>

              </div>
            )}
          </div>

          {navLinks.slice(1).map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className="text-lg text-[#737373] hover:text-[#23A6F0]"
            >
              {link.label}
            </Link>
          ))}

          {isLoggedIn ? (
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

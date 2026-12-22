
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
  Trash2,
} from "lucide-react";

import { setUser } from "../store/client/clientActions";
import { fetchCategories } from "../store/product/productThunks";

import {
  removeFromCart,
  increaseCount,
  decreaseCount,
} from "../store/shoppingCart/shoppingCartActions";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
  { label: "Team", path: "/team" },
];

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
  const [cartDropdownOpen, setCartDropdownOpen] = useState(false);

  const dispatch = useDispatch();

  const user = useSelector((state) => state.client.user);
  const categories = useSelector(
    (state) => state.product.categories
  );

  const cart = useSelector(
    (state) => state.shoppingCart.cart
  ) || [];

  useEffect(() => {
    if (!categories || categories.length === 0) {
      dispatch(fetchCategories());
    }
  }, [dispatch, categories]);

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

  const womenCategories = (categories || []).filter(
    (category) => category.code?.startsWith("k:")
  );

  const menCategories = (categories || []).filter(
    (category) => category.code?.startsWith("e:")
  );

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

  const cartCount = cart.reduce(
    (total, item) => total + item.count,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) =>
      total +
      Number(item.product.price || 0) * item.count,
    0
  );

  const getProductName = (product) =>
    product.name || product.title || "Product";

  const getProductImage = (product) => {
    const images = product.images;

    if (Array.isArray(images)) {
      return (
        images[0]?.url ||
        images[0] ||
        product.image ||
        "/placeholder.png"
      );
    }

    return images?.url || product.image || "/placeholder.png";
  };

  const CartContent = () => (
    <div className="w-full text-[#252B42]">
      <h3 className="mb-4 text-lg font-bold">
        Shopping Cart ({cartCount})
      </h3>

      {cart.length === 0 ? (
        <div className="py-8 text-center">
          <ShoppingCart
            size={35}
            className="mx-auto mb-3 text-gray-300"
          />
          <p className="text-sm text-gray-500">
            Your shopping cart is empty.
          </p>
        </div>
      ) : (
        <>
          <div className="max-h-80 space-y-4 overflow-y-auto">
            {cart.map((item) => (
              <div
                key={item.product.id}
                className="flex gap-3 border-b border-gray-100 pb-4"
              >
                <img
                  src={getProductImage(item.product)}
                  alt={getProductName(item.product)}
                  className="h-16 w-16 rounded object-cover"
                />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold">
                    {getProductName(item.product)}
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    {item.product.price} TL
                  </p>

                  <div className="mt-2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        dispatch(decreaseCount(item.product.id))
                      }
                      className="h-6 w-6 rounded border text-sm"
                    >
                      -
                    </button>

                    <span className="text-sm">
                      {item.count}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        dispatch(increaseCount(item.product.id))
                      }
                      className="h-6 w-6 rounded border text-sm"
                    >
                      +
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        dispatch(removeFromCart(item.product.id))
                      }
                      className="ml-auto text-red-500"
                      aria-label="Remove product"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex justify-between border-t pt-4 font-bold">
            <span>Total:</span>
            <span>{cartTotal.toFixed(2)} TL</span>
          </div>

          <Link
            to="/cart"
            onClick={() => setCartDropdownOpen(false)}
            className="mt-4 block rounded bg-[#23A6F0] py-3 text-center text-sm font-bold text-white hover:bg-[#168bd0]"
          >
            Go to Cart
          </Link>
        </>
      )}
    </div>
  );

  return (
    <header className="relative z-50 flex w-full flex-col bg-white">

      {/* Desktop Header */}
      <div className="flex w-full items-center justify-between px-6 py-5 md:px-10 lg:px-16">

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

          {/* Desktop Cart */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setCartDropdownOpen(!cartDropdownOpen)
              }
              aria-label="Shopping cart"
              className="relative"
            >
              <ShoppingCart size={20} />

              {cartCount > 0 && (
                <span className="absolute -right-3 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#23A6F0] text-xs text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {cartDropdownOpen && (
              <div className="absolute right-0 top-full z-50 mt-4 w-80 rounded-lg bg-white p-5 shadow-xl">
                <CartContent />
              </div>
            )}
          </div>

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

          <button
            type="button"
            onClick={() =>
              setCartDropdownOpen(!cartDropdownOpen)
            }
            aria-label="Shopping cart"
            className="relative"
          >
            <ShoppingCart size={22} />

            {cartCount > 0 && (
              <span className="absolute -right-3 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#23A6F0] text-xs text-white">
                {cartCount}
              </span>
            )}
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

      {/* Mobile Cart Dropdown */}
      {cartDropdownOpen && (
        <div className="absolute right-4 top-20 z-[60] w-[calc(100%-2rem)] max-w-sm rounded-lg bg-white p-5 shadow-xl md:hidden">
          <CartContent />
        </div>
      )}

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

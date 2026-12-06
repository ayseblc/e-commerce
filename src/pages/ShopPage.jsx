
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ChevronRight, Grid2X2, List } from "lucide-react";

import ProductCard from "../components/ProductCard";

import {
  fetchProducts,
  fetchCategories,
} from "../store/product/productThunks";

const brands = ["Hooli", "Lyft", "LEAF", "stripe", "AWS", "Reddit"];

function ShopPage() {
  const dispatch = useDispatch();

  const productList = useSelector(
    (state) => state.product.productList
  );

  const categories = useSelector(
    (state) => state.product.categories
  );

  const fetchState = useSelector(
    (state) => state.product.fetchState
  );

  const [currentPage, setCurrentPage] = useState(1);
  const [view, setView] = useState("grid");
  const [sort, setSort] = useState("Popularity");

  const productsPerPage = 8;

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  const products = Array.isArray(productList)
    ? productList
    : [];

  // Die fünf bestbewerteten Kategorien
  const topCategories = [...(categories || [])]
    .sort(
      (a, b) => Number(b.rating || 0) - Number(a.rating || 0)
    )
    .slice(0, 5);

  // Kategorie-Link anhand des API-Codes erstellen
  function getCategoryPath(category) {
    const [genderCode, ...categoryParts] = category.code.split(":");

    const gender = genderCode === "k" ? "kadin" : "erkek";
    const categoryName = categoryParts.join(":");

    return `/shop/${gender}/${encodeURIComponent(categoryName)}/${category.id}`;
  }

  const sortedProducts = [...products].sort((a, b) => {
    const priceA = Number(a.price ?? 0);
    const priceB = Number(b.price ?? 0);

    if (sort === "Price: Low to High") {
      return priceA - priceB;
    }

    if (sort === "Price: High to Low") {
      return priceB - priceA;
    }

    return (a.id ?? 0) - (b.id ?? 0);
  });

  const totalPages = Math.ceil(
    sortedProducts.length / productsPerPage
  );

  const startIndex = (currentPage - 1) * productsPerPage;

  const visibleProducts = sortedProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  function changePage(page) {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function getProductData(product) {
    const productImage =
      product.image ??
      product.images?.[0]?.url ??
      product.images?.[0] ??
      `https://placehold.co/600x700/F5F5F5/737373?text=Product+${product.id}`;

    const productTitle =
      product.name ?? product.title ?? "Product";

    const productCategory =
      product.category?.name ??
      product.category ??
      "English Department";

    const productPrice = Number(product.price ?? 0);

    return {
      productId: product.id,
      image: productImage,
      title: productTitle,
      category: productCategory,
      oldPrice: product.original_price
        ? `$${Number(product.original_price).toFixed(2)}`
        : "",
      price: `$${productPrice.toFixed(2)}`,
    };
  }

  return (
    <main className="flex w-full flex-col">

      {/* Shop Titel */}
      <section className="flex w-full flex-col items-center justify-center gap-4 bg-[#FAFAFA] px-6 py-8 md:flex-row md:justify-between md:px-12 md:py-6 lg:px-20">
        <h1 className="text-2xl font-bold text-[#252B42]">
          Shop
        </h1>

        <div className="flex items-center gap-3 text-sm font-bold">
          <Link to="/" className="text-[#252B42]">
            Home
          </Link>

          <ChevronRight size={16} className="text-[#BDBDBD]" />

          <span className="text-[#BDBDBD]">Shop</span>
        </div>
      </section>

      {/* Top 5 Kategorien nach Rating */}
      <section className="grid w-full grid-cols-1 gap-4 px-6 py-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:px-20">
        {topCategories.length > 0 ? (
          topCategories.map((category) => (
            <Link
              key={category.id}
              to={getCategoryPath(category)}
              className="group relative flex h-[220px] items-center justify-center overflow-hidden bg-[#E5E5E5]"
            >
              <img
                src={category.img}
                alt={category.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/40" />

              <div className="relative z-10 text-center text-white">
                <h2 className="text-xl font-bold">
                  {category.title}
                </h2>

                <p className="mt-1 text-sm font-bold">
                  Rating: {category.rating}
                </p>
              </div>
            </Link>
          ))
        ) : (
          <p className="col-span-full py-8 text-center text-[#737373]">
            Loading categories...
          </p>
        )}
      </section>

      {/* Produktbereich */}
      <section className="flex w-full flex-col gap-6 px-6 py-6 md:px-12 lg:px-20">

        <div className="flex w-full flex-col items-center gap-5 md:flex-row md:justify-between">

          <p className="w-full text-center text-sm font-bold text-[#737373] md:flex-1 md:text-left">
            {fetchState === "FETCHING"
              ? "Loading products..."
              : `Showing ${
                  products.length === 0 ? 0 : startIndex + 1
                }–${Math.min(
                  startIndex + productsPerPage,
                  products.length
                )} of ${products.length} results`}
          </p>

          {/* Grid und List Ansicht */}
          <div className="flex w-full flex-1 items-center justify-center gap-4">
            <span className="text-sm font-bold text-[#737373]">
              Views:
            </span>

            <button
              type="button"
              onClick={() => setView("grid")}
              aria-label="Grid view"
              className={`flex h-10 w-10 items-center justify-center rounded-md border ${
                view === "grid"
                  ? "border-[#23A6F0] bg-[#23A6F0] text-white"
                  : "border-[#E8E8E8] text-[#252B42]"
              }`}
            >
              <Grid2X2 size={18} />
            </button>

            <button
              type="button"
              onClick={() => setView("list")}
              aria-label="List view"
              className={`flex h-10 w-10 items-center justify-center rounded-md border ${
                view === "list"
                  ? "border-[#23A6F0] bg-[#23A6F0] text-white"
                  : "border-[#E8E8E8] text-[#252B42]"
              }`}
            >
              <List size={18} />
            </button>
          </div>

          {/* Sortierung */}
          <div className="flex w-full flex-1 items-center justify-center gap-3 md:justify-end">
            <select
              value={sort}
              onChange={(event) => {
                setSort(event.target.value);
                setCurrentPage(1);
              }}
              className="rounded-md border border-[#E8E8E8] bg-[#F9F9F9] px-3 py-3 text-sm text-[#737373] outline-none"
            >
              <option>Popularity</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>

            <button
              type="button"
              className="rounded-md bg-[#23A6F0] px-5 py-3 text-sm font-bold text-white"
            >
              Filter
            </button>
          </div>
        </div>

        {/* Produkte */}
        {fetchState === "FETCHING" && products.length === 0 ? (
          <p className="py-12 text-center text-[#737373]">
            Loading products...
          </p>
        ) : fetchState === "FAILED" && products.length === 0 ? (
          <p className="py-12 text-center text-red-500">
            Could not load products. Please try again.
          </p>
        ) : products.length === 0 ? (
          <p className="py-12 text-center text-[#737373]">
            No products available.
          </p>
        ) : (
          <div
            className={`flex w-full flex-wrap ${
              view === "grid"
                ? "justify-center gap-y-8"
                : "flex-col gap-y-6"
            }`}
          >
            {visibleProducts.map((product, index) => (
              <div
                key={product.id ?? index}
                className={`flex justify-center px-2 ${
                  view === "grid"
                    ? "w-full sm:w-1/2 lg:w-1/4"
                    : "w-full"
                }`}
              >
                <ProductCard {...getProductData(product)} />
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex w-full items-center justify-center py-8">
            <div className="flex overflow-hidden rounded-md border border-[#E8E8E8]">

              <button
                type="button"
                onClick={() => changePage(1)}
                disabled={currentPage === 1}
                className="bg-[#F3F3F3] px-4 py-4 text-sm font-bold text-[#737373] disabled:opacity-50"
              >
                First
              </button>

              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => changePage(page)}
                  className={`px-5 py-4 text-sm font-bold ${
                    currentPage === page
                      ? "bg-[#23A6F0] text-white"
                      : "bg-white text-[#23A6F0]"
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                type="button"
                onClick={() => changePage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="bg-[#23A6F0] px-5 py-4 text-sm font-bold text-white disabled:opacity-50"
              >
                Next
              </button>

            </div>
          </div>
        )}
      </section>

      {/* Marken */}
      <section className="flex w-full flex-col items-center justify-center gap-10 bg-[#FAFAFA] px-6 py-12 md:flex-row md:flex-wrap md:justify-between md:px-12 lg:px-20">
        {brands.map((brand) => (
          <span
            key={brand}
            className="text-2xl font-bold text-[#737373]"
          >
            {brand}
          </span>
        ))}
      </section>

    </main>
  );
}

export default ShopPage;

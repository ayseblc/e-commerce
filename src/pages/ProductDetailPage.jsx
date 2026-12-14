
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  ShoppingCart,
  LoaderCircle,
  Star,
} from "lucide-react";

import ProductCard from "../components/ProductCard";
import { fetchProductById } from "../store/product/productThunks";

const brands = ["Hooli", "Lyft", "LEAF", "stripe", "AWS", "Reddit"];

const tabs = [
  "Description",
  "Additional Information",
  "Reviews (0)",
];

function ProductDetailPage() {
  const dispatch = useDispatch();

  const {
    gender,
    categoryName,
    categoryId,
    productId,
  } = useParams();

  // Redux State
  const product = useSelector(
    (state) => state.product.product
  );

  const productList = useSelector(
    (state) => state.product.productList
  );

  const fetchState = useSelector(
    (state) => state.product.fetchState
  );

  // Local State
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState("Description");
  const [quantity, setQuantity] = useState(1);

  // Einzelnes Produkt laden
  useEffect(() => {
    dispatch(fetchProductById(productId));
  }, [dispatch, productId]);

  // Produktbilder aus der API
  const gallery = product?.images?.length
    ? product.images.map((image) => image.url)
    : [];

  // Ladezustand
  if (fetchState === "FETCHING" || !product) {
    return (
      <main
        className="flex min-h-[60vh] w-full flex-col items-center justify-center gap-4"
        role="status"
        aria-live="polite"
      >
        {fetchState === "FAILED" ? (
          <>
            <p className="text-lg font-bold text-red-500">
              Could not load product.
            </p>

            <Link
              to={`/shop/${gender}/${categoryName}/${categoryId}`}
              className="rounded-md bg-[#23A6F0] px-5 py-3 text-sm font-bold text-white"
            >
              Back to Shop
            </Link>
          </>
        ) : (
          <>
            <LoaderCircle
              size={48}
              className="animate-spin text-[#23A6F0]"
            />

            <p className="text-sm font-bold text-[#737373]">
              Loading product...
            </p>
          </>
        )}
      </main>
    );
  }

  // Produktbild
  const productImage =
    gallery[activeImage] ||
    "https://placehold.co/600x700/F5F5F5/737373?text=Product";

  // Ähnliche Produkte aus der bereits geladenen Produktliste
  const relatedProducts = Array.isArray(productList)
    ? productList
        .filter((item) => item.id !== product.id)
        .slice(0, 4)
    : [];

  return (
    <main className="flex w-full flex-col bg-white">

      {/* Breadcrumb und Zurück */}
      <section className="flex w-full flex-col bg-[#FAFAFA]">

        <div className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center gap-3 px-6 py-6 text-xs font-bold md:px-10">

          <Link to="/" className="text-[#252B42]">
            Home
          </Link>

          <ChevronRight
            size={14}
            className="text-[#BDBDBD]"
          />

          <Link
            to={`/shop/${gender}/${categoryName}/${categoryId}`}
            className="text-[#737373]"
          >
            Shop
          </Link>

          <ChevronRight
            size={14}
            className="text-[#BDBDBD]"
          />

          <span className="text-[#252B42]">
            {product.name}
          </span>
        </div>

        <div className="mx-auto w-full max-w-[1120px] px-6 pb-5 md:px-10">

          <Link
            to={`/shop/${gender}/${categoryName}/${categoryId}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#23A6F0] transition-colors hover:text-[#252B42]"
          >
            <ChevronLeft size={18} />
            Back to Shop
          </Link>

        </div>

        {/* Produktinformationen */}
        <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-8 px-6 pb-10 md:flex-row md:items-start md:gap-7 md:px-10 md:pb-12">

          {/* Produktbilder */}
          <div className="flex w-full flex-col gap-4 md:w-1/2">

            <div className="relative h-[320px] w-full overflow-hidden bg-[#F1F1F1] sm:h-[420px] md:h-[400px] lg:h-[450px]">

              <img
                src={productImage}
                alt={product.name}
                className="h-full w-full object-contain"
              />

              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImage((current) =>
                        current === 0
                          ? gallery.length - 1
                          : current - 1
                      )
                    }
                    aria-label="Previous product image"
                    className="absolute left-3 top-1/2 flex -translate-y-1/2 items-center justify-center text-[#252B42]"
                  >
                    <ChevronLeft size={34} />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveImage((current) =>
                        current === gallery.length - 1
                          ? 0
                          : current + 1
                      )
                    }
                    aria-label="Next product image"
                    className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center justify-center text-[#252B42]"
                  >
                    <ChevronRight size={34} />
                  </button>
                </>
              )}

            </div>

            {/* Bildvorschau */}
            {gallery.length > 1 && (
              <div className="flex gap-4">
                {gallery.map((image, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    aria-label={`Show product image ${index + 1}`}
                    className={`h-16 w-16 overflow-hidden border-2 ${
                      activeImage === index
                        ? "border-[#23A6F0]"
                        : "border-transparent"
                    }`}
                  >
                    <img
                      src={image}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

          </div>

          {/* Produktdetails */}
          <div className="flex w-full flex-col md:w-1/2 md:pt-1">

            <h1 className="text-xl font-bold text-[#252B42]">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="mt-3 flex flex-wrap items-center gap-2">

              <div className="flex items-center gap-1 text-[#F3CD03]">
                <Star size={16} fill="currentColor" />
                <span className="text-sm font-bold text-[#252B42]">
                  {product.rating}
                </span>
              </div>

              <span className="text-xs font-bold text-[#737373]">
                {product.sell_count} sold
              </span>

            </div>

            {/* Preis */}
            <p className="mt-4 text-xl font-bold text-[#252B42]">
              ${Number(product.price).toFixed(2)}
            </p>

            {/* Lagerbestand */}
            <p className="mt-1 text-xs font-bold text-[#737373]">
              Availability:{" "}
              <span className={product.stock > 0 ? "text-[#23A6A7]" : "text-red-500"}>
                {product.stock > 0
                  ? `${product.stock} in Stock`
                  : "Out of Stock"}
              </span>
            </p>

            {/* Beschreibung */}
            <p className="mt-5 border-b border-[#E8E8E8] pb-5 text-xs leading-5 text-[#737373]">
              {product.description}
            </p>

            {/* Aktionen */}
            <div className="mt-6 flex flex-wrap items-center gap-2">

              <button
                type="button"
                disabled={product.stock <= 0}
                className="h-9 rounded-sm bg-[#23A6F0] px-4 text-xs font-bold text-white disabled:opacity-50"
              >
                Add to Cart
              </button>

              <button
                type="button"
                aria-label="Add to wishlist"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8E8E8] text-[#252B42]"
              >
                <Heart size={16} />
              </button>

              <button
                type="button"
                aria-label="Shopping cart"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8E8E8] text-[#252B42]"
              >
                <ShoppingCart size={16} />
              </button>

            </div>

            {/* Menge */}
            <div className="mt-3 flex items-center gap-2 text-xs text-[#737373]">

              <span>Quantity</span>

              <button
                type="button"
                onClick={() =>
                  setQuantity(Math.max(1, quantity - 1))
                }
                className="h-7 w-7 border border-[#E8E8E8]"
              >
                −
              </button>

              <span className="min-w-5 text-center">
                {quantity}
              </span>

              <button
                type="button"
                onClick={() =>
                  setQuantity(
                    Math.min(product.stock, quantity + 1)
                  )
                }
                disabled={quantity >= product.stock}
                className="h-7 w-7 border border-[#E8E8E8] disabled:opacity-50"
              >
                +
              </button>

            </div>

          </div>
        </div>
      </section>

      {/* Produkt Tabs */}
      <section className="mx-auto flex w-full max-w-[1120px] flex-col px-6 py-8 md:px-10 md:py-10">

        <div className="flex flex-wrap items-center justify-center gap-6 border-b border-[#E8E8E8] pb-4 text-[11px] font-bold text-[#737373] sm:gap-10">

          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`pb-2 ${
                activeTab === tab
                  ? "border-b-2 border-[#23856D] text-[#252B42]"
                  : ""
              }`}
            >
              {tab}
            </button>
          ))}

        </div>

        {activeTab === "Description" && (
          <div className="flex flex-col gap-7 py-8">

            <h2 className="text-lg font-bold text-[#252B42]">
              Product Description
            </h2>

            <p className="text-sm leading-6 text-[#737373]">
              {product.description}
            </p>

          </div>
        )}

        {activeTab === "Additional Information" && (
          <div className="flex flex-col gap-3 py-8 text-sm text-[#737373]">

            <p>Product ID: {product.id}</p>
            <p>Category ID: {product.category_id}</p>
            <p>Store ID: {product.store_id}</p>
            <p>Stock: {product.stock}</p>
            <p>Rating: {product.rating}</p>
            <p>Sold: {product.sell_count}</p>

          </div>
        )}

        {activeTab === "Reviews (0)" && (
          <div className="flex flex-col items-center gap-3 py-10 text-center">

            <h2 className="text-base font-bold text-[#252B42]">
              Customer Reviews
            </h2>

            <p className="text-sm text-[#737373]">
              There are no reviews yet.
            </p>

          </div>
        )}

      </section>

      {/* Ähnliche Produkte */}
      {relatedProducts.length > 0 && (
        <section className="flex w-full flex-col items-center bg-[#FAFAFA] px-6 py-10 md:px-10 md:py-12">

          <div className="mx-auto flex w-full max-w-[1120px] flex-col">

            <h2 className="border-b border-[#E8E8E8] pb-5 text-base font-bold text-[#252B42]">
              BESTSELLER PRODUCTS
            </h2>

            <div className="mt-8 flex w-full flex-wrap justify-center gap-y-8">

              {relatedProducts.map((item) => (
                <div
                  key={item.id}
                  className="flex w-full justify-center px-2 sm:w-1/2 lg:w-1/4"
                >
                  <ProductCard
                    productId={item.id}
                    image={item.images?.[0]?.url}
                    title={item.name}
                    category={item.category?.name || "English Department"}
                    categoryId={item.category_id}
                    price={`$${Number(item.price).toFixed(2)}`}
                  />
                </div>
              ))}

            </div>
          </div>
        </section>
      )}

      {/* Marken */}
      <section className="flex w-full flex-col items-center justify-center gap-8 bg-[#FAFAFA] px-6 py-10 sm:flex-row sm:flex-wrap sm:gap-12 md:gap-16 md:py-12">

        {brands.map((brand) => (
          <span
            key={brand}
            className="text-2xl font-bold tracking-tight text-[#737373]"
          >
            {brand}
          </span>
        ))}

      </section>

    </main>
  );
}

export default ProductDetailPage;

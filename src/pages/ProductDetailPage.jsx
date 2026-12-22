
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
import { addToCart } from "../store/shoppingCart/shoppingCartActions";

const brands = ["Hooli", "Lyft", "LEAF", "stripe", "AWS", "Reddit"];

function ProductDetailPage() {
  const dispatch = useDispatch();

  const { gender, categoryName, categoryId, productId } = useParams();

  const product = useSelector((state) => state.product.product);
  const productList = useSelector((state) => state.product.productList);
  const fetchState = useSelector((state) => state.product.fetchState);

  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState("Description");
  const [quantity, setQuantity] = useState(1);
  const [addedMessage, setAddedMessage] = useState(false);

  useEffect(() => {
    dispatch(fetchProductById(productId));
  }, [dispatch, productId]);

  const gallery = product?.images?.length
    ? product.images.map((image) =>
        typeof image === "string" ? image : image.url
      ).filter(Boolean)
    : [];

  const shopUrl = `/shop/${gender}/${categoryName}/${categoryId}`;

  if (fetchState === "FETCHING" || !product || String(product.id) !== String(productId)) {
    return (
      <main className="flex min-h-[60vh] w-full flex-col items-center justify-center gap-4">
        {fetchState === "FAILED" ? (
          <>
            <p className="font-bold text-red-500">
              Could not load product.
            </p>
            <Link
              to={shopUrl}
              className="rounded bg-[#23A6F0] px-5 py-3 font-bold text-white"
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

  const productImage =
    gallery[activeImage] ||
    "https://placehold.co/600x700/F5F5F5/737373?text=Product";

  const relatedProducts = Array.isArray(productList)
    ? productList
        .filter((item) => item.id !== product.id)
        .slice(0, 4)
    : [];

  const handleAddToCart = () => {
    if (product.stock <= 0) return;

    // Fügt das Produkt entsprechend der ausgewählten Menge hinzu.
    for (let i = 0; i < quantity; i++) {
      dispatch(addToCart(product));
    }

    setAddedMessage(true);
    setTimeout(() => setAddedMessage(false), 2500);
  };

  return (
    <main className="flex w-full flex-col bg-white">

      {/* Breadcrumb */}
      <section className="flex w-full flex-col bg-[#FAFAFA]">
        <div className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center gap-3 px-6 py-6 text-xs font-bold md:px-10">
          <Link to="/" className="text-[#252B42]">
            Home
          </Link>

          <ChevronRight size={14} className="text-[#BDBDBD]" />

          <Link to={shopUrl} className="text-[#737373]">
            Shop
          </Link>

          <ChevronRight size={14} className="text-[#BDBDBD]" />

          <span className="text-[#252B42]">
            {product.name}
          </span>
        </div>

        <div className="mx-auto w-full max-w-[1120px] px-6 pb-5 md:px-10">
          <Link
            to={shopUrl}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#23A6F0] hover:text-[#252B42]"
          >
            <ChevronLeft size={18} />
            Back to Shop
          </Link>
        </div>

        {/* Product */}
        <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-8 px-6 pb-10 md:flex-row md:gap-7 md:px-10">

          {/* Images */}
          <div className="flex w-full flex-col gap-4 md:w-1/2">
            <div className="relative h-[320px] w-full overflow-hidden bg-[#F1F1F1] sm:h-[420px] md:h-[400px]">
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
                        current === 0 ? gallery.length - 1 : current - 1
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2"
                  >
                    <ChevronLeft size={34} />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveImage((current) =>
                        current === gallery.length - 1 ? 0 : current + 1
                      )
                    }
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    <ChevronRight size={34} />
                  </button>
                </>
              )}
            </div>

            {gallery.length > 1 && (
              <div className="flex gap-3">
                {gallery.map((image, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    className={`h-16 w-16 overflow-hidden border-2 ${
                      activeImage === index
                        ? "border-[#23A6F0]"
                        : "border-transparent"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex w-full flex-col md:w-1/2">
            <h1 className="text-xl font-bold text-[#252B42]">
              {product.name}
            </h1>

            <div className="mt-3 flex items-center gap-2">
              <Star size={16} fill="currentColor" className="text-[#F3CD03]" />
              <span className="text-sm font-bold text-[#252B42]">
                {product.rating}
              </span>
              <span className="text-xs font-bold text-[#737373]">
                {product.sell_count} sold
              </span>
            </div>

            <p className="mt-4 text-xl font-bold text-[#252B42]">
              ${Number(product.price).toFixed(2)}
            </p>

            <p className="mt-1 text-xs font-bold text-[#737373]">
              Availability:{" "}
              <span className={product.stock > 0 ? "text-[#23856D]" : "text-red-500"}>
                {product.stock > 0
                  ? `${product.stock} in Stock`
                  : "Out of Stock"}
              </span>
            </p>

            <p className="mt-5 border-b border-[#E8E8E8] pb-5 text-xs leading-5 text-[#737373]">
              {product.description}
            </p>

            {/* Add to Cart */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="h-10 rounded-sm bg-[#23A6F0] px-5 text-xs font-bold text-white transition hover:bg-[#168bd0] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Add to Cart
              </button>

              <button
                type="button"
                aria-label="Add to favorites"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E8E8E8]"
              >
                <Heart size={17} />
              </button>

              <button
                type="button"
                aria-label="Shopping cart"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E8E8E8]"
              >
                <ShoppingCart size={17} />
              </button>
            </div>

            {addedMessage && (
              <p className="mt-3 text-sm font-bold text-[#23856D]">
                Product added to shopping cart!
              </p>
            )}

            {/* Quantity */}
            <div className="mt-4 flex items-center gap-3 text-xs text-[#737373]">
              <span>Quantity</span>

              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="h-7 w-7 border border-[#E8E8E8]"
              >
                −
              </button>

              <span className="min-w-5 text-center">{quantity}</span>

              <button
                type="button"
                onClick={() =>
                  setQuantity(Math.min(product.stock, quantity + 1))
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

      {/* Tabs */}
      <section className="mx-auto flex w-full max-w-[1120px] flex-col px-6 py-8 md:px-10">
        <div className="flex flex-wrap justify-center gap-8 border-b border-[#E8E8E8] pb-4 text-xs font-bold text-[#737373]">
          {["Description", "Additional Information", "Reviews (0)"].map((tab) => (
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
          <div className="py-8">
            <h2 className="mb-4 text-lg font-bold text-[#252B42]">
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
          <p className="py-10 text-center text-sm text-[#737373]">
            There are no reviews yet.
          </p>
        )}
      </section>

      {/* Bestseller Products */}
      {relatedProducts.length > 0 && (
        <section className="flex w-full flex-col items-center bg-[#FAFAFA] px-6 py-10 md:px-10">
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

      {/* Brands */}
      <section className="flex w-full flex-wrap items-center justify-center gap-10 bg-[#FAFAFA] px-6 py-12">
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

export default ProductDetailPage;

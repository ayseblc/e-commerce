
import { Link, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { ShoppingCart } from "lucide-react";
import { addToCart } from "../store/shoppingCart/shoppingCartActions";

function createSlug(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/ı/g, "i")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function ProductCard({
  productId,
  image,
  title,
  category,
  oldPrice,
  price,
  categoryId,
}) {
  const { gender, categoryName } = useParams();
  const dispatch = useDispatch();

  const productSlug = createSlug(title);

  const productUrl = `/shop/${gender || "kadin"}/${categoryName || "all"}/${categoryId || "1"}/${productSlug}/${productId}`;

  const handleAddToCart = (e) => {
    e.preventDefault();

    const product = {
      id: productId,
      name: title,
      image: image,
      price: Number(
        String(price).replace(/[^\d.,]/g, "").replace(",", ".")
      ),
      category: category,
      oldPrice: oldPrice,
    };

    dispatch(addToCart(product));
  };

  return (
    <div className="group flex w-full flex-col items-center bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      <Link
        to={productUrl}
        aria-label={`View details for ${title}`}
        className="flex w-full flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#23A6F0]"
      >
        <img
          src={image}
          alt={title}
          className="h-[320px] w-full object-contain transition-transform duration-300 group-hover:scale-[1.02] sm:h-[380px] lg:h-[440px]"
        />

        <div className="flex w-full flex-col items-center gap-2 px-4 py-4 text-center">

          <h3 className="text-base font-bold text-[#252B42] transition-colors group-hover:text-[#23A6F0]">
            {title}
          </h3>

          <p className="text-sm font-bold text-[#737373]">
            {category}
          </p>

          <div className="flex items-center gap-2">
            <span className="text-base font-bold text-[#BDBDBD]">
              {oldPrice}
            </span>

            <span className="text-base font-bold text-[#23856D]">
              {price}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded-full bg-[#23A6F0]" />
            <span className="h-4 w-4 rounded-full bg-[#23856D]" />
            <span className="h-4 w-4 rounded-full bg-[#E77C40]" />
            <span className="h-4 w-4 rounded-full bg-[#252B42]" />
          </div>
        </div>
      </Link>

      {/* Add to Cart Button */}
      <button
        type="button"
        onClick={handleAddToCart}
        className="mb-5 flex items-center justify-center gap-2 rounded-md bg-[#23A6F0] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#168bd0]"
      >
        <ShoppingCart size={17} />
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;


import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  ChevronLeft,
  ChevronRight,
  Trash2,
  ShoppingBag,
  Tag,
} from "lucide-react";

import {
  increaseCount,
  decreaseCount,
  removeFromCart,
  setChecked,
} from "../store/shoppingCart/shoppingCartActions";

function ShoppingCartPage() {
  const dispatch = useDispatch();

  const cart =
    useSelector((state) => state.shoppingCart.cart) || [];

  // Produktbild
  const getProductImage = (product) => {
    if (Array.isArray(product.images)) {
      return (
        product.images[0]?.url ||
        product.images[0] ||
        product.image ||
        "https://placehold.co/100x100?text=Product"
      );
    }

    return (
      product.images?.url ||
      product.image ||
      "https://placehold.co/100x100?text=Product"
    );
  };

  // Produktname
  const getProductName = (product) =>
    product.name || product.title || "Product";

  // Ausgewählte Produkte
  const selectedItems = cart.filter(
    (item) => item.checked
  );

  // Gesamtanzahl ausgewählter Produkte
  const selectedCount = selectedItems.reduce(
    (total, item) => total + item.count,
    0
  );

  // Produktpreis
  const productsTotal = selectedItems.reduce(
    (total, item) =>
      total +
      Number(item.product.price || 0) * item.count,
    0
  );

  // Kostenloser Versand
  const shippingCost = 0;

  // Rabatt vorerst 0
  const discount = 0;

  // Gesamtbetrag
  const grandTotal =
    productsTotal + shippingCost - discount;

  // Alle Produkte ausgewählt?
  const allChecked =
    cart.length > 0 &&
    cart.every((item) => item.checked);

  // Alle Produkte auswählen / abwählen
  const handleSelectAll = () => {
    cart.forEach((item) => {
      if (item.checked !== !allChecked) {
        dispatch(setChecked(item.product.id));
      }
    });
  };

  return (
    <main className="min-h-screen w-full bg-[#FAFAFA]">

      {/* HEADER */}
      <section className="bg-white px-6 py-8 md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-3">

          <Link
            to="/shop"
            className="flex w-fit items-center gap-2 text-sm font-bold text-[#23A6F0] hover:text-[#168bd0]"
          >
            <ChevronLeft size={18} />
            Continue Shopping
          </Link>

          <h1 className="text-2xl font-bold text-[#252B42]">
            Shopping Cart
          </h1>

          <p className="text-sm text-[#737373]">
            {cart.length} different products in your shopping cart
          </p>

        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-start gap-6 px-4 py-8 md:px-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:px-10">

        {/* LEFT SIDE: CART */}
        <div className="flex min-w-0 flex-col gap-4">

          {cart.length === 0 ? (

            /* EMPTY CART */
            <div className="flex min-h-[350px] flex-col items-center justify-center rounded-lg bg-white px-6 py-12 text-center">

              <ShoppingBag
                size={55}
                className="mb-5 text-[#BDBDBD]"
              />

              <h2 className="text-xl font-bold text-[#252B42]">
                Your shopping cart is empty
              </h2>

              <p className="mt-2 text-sm text-[#737373]">
                Discover our products and add something to your cart.
              </p>

              <Link
                to="/shop"
                className="mt-6 rounded-md bg-[#23A6F0] px-6 py-3 text-sm font-bold text-white hover:bg-[#168bd0]"
              >
                Go Shopping
              </Link>

            </div>

          ) : (
            <>
              {/* SELECT ALL */}
              <div className="flex items-center justify-between rounded-lg bg-white px-5 py-4">

                <label className="flex cursor-pointer items-center gap-3 text-sm font-bold text-[#252B42]">

                  <input
                    type="checkbox"
                    checked={allChecked}
                    onChange={handleSelectAll}
                    className="h-4 w-4 accent-[#23A6F0]"
                  />

                  Select All Products
                </label>

                <span className="text-xs text-[#737373]">
                  {selectedCount} items selected
                </span>

              </div>

              {/* TABLE HEADER */}
              <div className="hidden grid-cols-[2fr_1fr_1fr_1fr_40px] gap-3 rounded-lg bg-white px-5 py-4 text-xs font-bold uppercase text-[#737373] md:grid">

                <span>Product</span>
                <span>Price</span>
                <span>Quantity</span>
                <span>Subtotal</span>
                <span></span>

              </div>

              {/* PRODUCT LIST */}
              <div className="flex flex-col gap-4">

                {cart.map((item) => {
                  const product = item.product;

                  const price = Number(product.price || 0);
                  const subtotal = price * item.count;

                  return (
                    <div
                      key={product.id}
                      className={`rounded-lg border bg-white p-4 transition ${
                        item.checked
                          ? "border-[#E8E8E8]"
                          : "border-[#E8E8E8] opacity-60"
                      }`}
                    >

                      <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[2fr_1fr_1fr_1fr_40px] md:gap-3">

                        {/* PRODUCT */}
                        <div className="flex items-center gap-3">

                          <input
                            type="checkbox"
                            checked={item.checked}
                            onChange={() =>
                              dispatch(setChecked(product.id))
                            }
                            aria-label={`Select ${getProductName(product)}`}
                            className="h-4 w-4 shrink-0 accent-[#23A6F0]"
                          />

                          <img
                            src={getProductImage(product)}
                            alt={getProductName(product)}
                            className="h-20 w-20 shrink-0 rounded-md bg-[#F5F5F5] object-contain"
                          />

                          <div className="min-w-0">

                            <h3 className="line-clamp-2 text-sm font-bold text-[#252B42]">
                              {getProductName(product)}
                            </h3>

                            <p className="mt-1 text-xs text-[#737373]">
                              Product ID: {product.id}
                            </p>

                            <p
                              className={`mt-1 text-xs ${
                                product.stock > 0
                                  ? "text-[#23856D]"
                                  : "text-red-500"
                              }`}
                            >
                              {product.stock > 0
                                ? "In Stock"
                                : "Out of Stock"}
                            </p>

                          </div>
                        </div>

                        {/* PRICE */}
                        <div className="flex items-center justify-between md:block">

                          <span className="text-xs text-[#737373] md:hidden">
                            Price
                          </span>

                          <span className="text-sm font-bold text-[#252B42]">
                            ${price.toFixed(2)}
                          </span>

                        </div>

                        {/* QUANTITY */}
                        <div className="flex items-center justify-between md:block">

                          <span className="text-xs text-[#737373] md:hidden">
                            Quantity
                          </span>

                          <div className="flex items-center gap-3">

                            <button
                              type="button"
                              onClick={() =>
                                dispatch(decreaseCount(product.id))
                              }
                              aria-label="Decrease quantity"
                              className="flex h-8 w-8 items-center justify-center rounded border border-[#E8E8E8] hover:bg-[#F5F5F5]"
                            >
                              −
                            </button>

                            <span className="min-w-5 text-center text-sm font-bold text-[#252B42]">
                              {item.count}
                            </span>

                            <button
                              type="button"
                              onClick={() =>
                                dispatch(increaseCount(product.id))
                              }
                              disabled={
                                item.count >= Number(product.stock || 0)
                              }
                              aria-label="Increase quantity"
                              className="flex h-8 w-8 items-center justify-center rounded border border-[#E8E8E8] hover:bg-[#F5F5F5] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              +
                            </button>

                          </div>
                        </div>

                        {/* SUBTOTAL */}
                        <div className="flex items-center justify-between md:block">

                          <span className="text-xs text-[#737373] md:hidden">
                            Subtotal
                          </span>

                          <span className="text-sm font-bold text-[#23856D]">
                            ${subtotal.toFixed(2)}
                          </span>

                        </div>

                        {/* REMOVE */}
                        <div className="flex justify-end">

                          <button
                            type="button"
                            onClick={() =>
                              dispatch(removeFromCart(product.id))
                            }
                            aria-label={`Remove ${getProductName(product)}`}
                            className="flex h-9 w-9 items-center justify-center rounded-full text-[#DB4444] transition hover:bg-red-50"
                          >
                            <Trash2 size={18} />
                          </button>

                        </div>

                      </div>
                    </div>
                  );
                })}

              </div>
            </>
          )}

        </div>

        {/* RIGHT SIDE: ORDER SUMMARY */}
        {cart.length > 0 && (
          <aside className="flex flex-col gap-4 lg:sticky lg:top-6">

            <div className="rounded-lg bg-white p-5 shadow-sm">

              <h2 className="mb-5 text-lg font-bold text-[#252B42]">
                Order Summary
              </h2>

              {/* PRODUCTS TOTAL */}
              <div className="flex items-center justify-between gap-3 py-3 text-sm">

                <span className="text-[#737373]">
                  Products Total
                </span>

                <span className="font-bold text-[#252B42]">
                  ${productsTotal.toFixed(2)}
                </span>

              </div>

              {/* SHIPPING */}
              <div className="flex items-center justify-between gap-3 border-t border-[#F0F0F0] py-3 text-sm">

                <span className="text-[#737373]">
                  Shipping
                </span>

                <span className="font-bold text-[#23856D]">
                  Free
                </span>

              </div>

              {/* DISCOUNT */}
              <div className="flex items-center justify-between gap-3 border-t border-[#F0F0F0] py-3 text-sm">

                <span className="text-[#737373]">
                  Discount
                </span>

                <span className="font-bold text-[#DB4444]">
                  -${discount.toFixed(2)}
                </span>

              </div>

              {/* GRAND TOTAL */}
              <div className="mt-2 flex items-center justify-between gap-3 border-t border-[#E8E8E8] pt-5">

                <span className="font-bold text-[#252B42]">
                  Grand Total
                </span>

                <span className="text-xl font-bold text-[#23856D]">
                  ${grandTotal.toFixed(2)}
                </span>

              </div>

              {/* CREATE ORDER BUTTON */}
              <Link
                to="/create-order"
                aria-disabled={selectedCount === 0}
                onClick={(event) => {
                  if (selectedCount === 0) {
                    event.preventDefault();
                  }
                }}
                className={`mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-[#F28C28] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#df7815] ${
                  selectedCount === 0
                    ? "cursor-not-allowed opacity-50"
                    : ""
                }`}
              >
                Create Order
                <ChevronRight size={16} />
              </Link>

              {/* FREE SHIPPING */}
              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-[#23856D]">

                <Tag size={14} />

                Free shipping on all orders

              </div>

            </div>

          </aside>
        )}

      </section>
    </main>
  );
}

export default ShoppingCartPage;

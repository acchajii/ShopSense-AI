"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import {
  Heart,
  ShoppingBag,
  ArrowLeft,
  Check,
  Scale,
} from "lucide-react";

import { products, formatPrice } from "@/lib/products";
import { useShop } from "@/context/ShopContext";
import ProductCard from "@/components/ProductCard";

export default function ProductDetails() {
  const params = useParams<{ id: string }>();

  const productId = params.id;

  const product = products.find(
    (item) => item.id === productId
  );

  const [color, setColor] = useState("");

  const {
    addToCart,
    toggleWishlist,
    toggleCompare,
    wishlist,
    compare,
  } = useShop();

  if (!product) {
    return (
      <div className="container-shell py-24 text-center">
        <h1 className="text-2xl font-bold">
          Product not found
        </h1>

        <Link
          href="/shop"
          className="mt-4 inline-block text-violet"
        >
          Back to shop
        </Link>
      </div>
    );
  }

  return (
    <section className="container-shell py-10">
      <Link
        href="/shop"
        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-muted"
      >
        <ArrowLeft size={15} />
        Back to shop
      </Link>

      <div className="grid gap-10 md:grid-cols-2">
        {/* Product Image */}
        <div className="overflow-hidden rounded-[28px] bg-panel">
          <img
            src={product.image}
            alt={product.name}
            className="h-full max-h-[580px] min-h-[350px] w-full object-cover"
          />
        </div>

        {/* Product Information */}
        <div className="py-2 md:py-8">
          <p className="eyebrow text-violet">
            {product.category}
          </p>

          <h1 className="mt-3 text-4xl font-black tracking-[-.05em]">
            {product.name}
          </h1>

          <p className="mt-3 text-sm text-amber-500">
            ★ {product.rating}
            <span className="text-muted">
              ({product.reviews} reviews)
            </span>
          </p>

          {/* Price */}
          <div className="mt-6 flex items-center gap-3">
            <span className="text-3xl font-black">
              {formatPrice(product.price)}
            </span>

            {product.originalPrice && (
              <span className="text-muted line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="mt-6 max-w-lg text-sm leading-7 text-slate-600">
            {product.description}
          </p>

          {/* Color Selection */}
          <div className="mt-8">
            <p className="text-xs font-extrabold">
              COLOR / FINISH
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              {product.colors.map((itemColor) => (
                <button
                  key={itemColor}
                  onClick={() => setColor(itemColor)}
                  className={`pill ${
                    color === itemColor
                      ? "pill-active"
                      : ""
                  }`}
                >
                  {itemColor}
                </button>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="mt-8">
            <p className="text-xs font-extrabold">
              WHY YOU'LL LOVE IT
            </p>

            <ul className="mt-3 grid gap-3">
              {product.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-2 text-sm text-slate-600"
                >
                  <Check
                    size={15}
                    className="text-emerald-600"
                  />

                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Stock Status */}
          <p className="mt-7 text-xs text-emerald-700">
            {product.stock > 0
              ? `In stock · ${product.stock} available in demo inventory`
              : "Currently unavailable"}
          </p>

          {/* Shopping Actions */}
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => addToCart(product.id)}
              disabled={product.stock <= 0}
              className="btn-primary flex-1 disabled:opacity-40"
            >
              <ShoppingBag size={17} />
              Add to cart
            </button>

            <button
              onClick={() => toggleWishlist(product.id)}
              className="grid h-12 w-12 place-items-center rounded-full border border-black/10"
              aria-label="Toggle wishlist"
            >
              <Heart
                fill={
                  wishlist.includes(product.id)
                    ? "currentColor"
                    : "none"
                }
                className={
                  wishlist.includes(product.id)
                    ? "text-rose-500"
                    : ""
                }
              />
            </button>

            <button
              onClick={() => toggleCompare(product.id)}
              className={`grid h-12 w-12 place-items-center rounded-full border border-black/10 ${
                compare.includes(product.id)
                  ? "text-violet"
                  : ""
              }`}
              aria-label="Compare product"
            >
              <Scale />
            </button>
          </div>

          <p className="mt-4 text-xs text-muted">
            Secure checkout and delivery options are not
            connected in this demo.
          </p>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-20">
        <h2 className="section-title text-3xl">
          More to discover.
        </h2>

        <div className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-4">
          {products
            .filter((item) => item.id !== product.id)
            .slice(0, 4)
            .map((item) => (
              <ProductCard
                key={item.id}
                product={item}
              />
            ))}
        </div>
      </div>
    </section>
  );
}

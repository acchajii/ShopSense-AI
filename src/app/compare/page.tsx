"use client";

import Link from "next/link";
import { useShop } from "@/context/ShopContext";
import { products, formatPrice } from "@/lib/products";
import { X, Scale } from "lucide-react";
import type { Product } from "@/lib/types";

export default function Compare() {
  const { compare, toggleCompare } = useShop();
  const items = products.filter((p: Product) => compare.includes(p.id));

  const rows: {
    label: string;
    fn: (p: Product) => string;
  }[] = [
    { label: "Price", fn: (p) => formatPrice(p.price) },
    { label: "Category", fn: (p) => p.category },
    { label: "Rating", fn: (p) => `★ ${p.rating} (${p.reviews})` },
    { label: "Key features", fn: (p) => p.features.join(" · ") },
    { label: "Availability", fn: (p) => `${p.stock} in demo stock` },
  ];

  return (
    <section className="container-shell min-h-[450px] py-14">
      <p className="eyebrow text-violet">SIDE BY SIDE</p>

      <h1 className="section-title mt-3">Compare your shortlist.</h1>

      <p className="mt-3 text-sm text-muted">
        Select up to three products from the shop to compare.
      </p>

      {items.length ? (
        <div className="mt-9 overflow-x-auto rounded-3xl border border-black/10">
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead>
              <tr>
                {items.map((p: Product) => (
                  <th key={p.id} className="w-1/3 p-4">
                    <button
                      onClick={() => toggleCompare(p.id)}
                      className="float-right text-muted"
                    >
                      <X size={15} />
                    </button>

                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-32 w-full rounded-xl object-cover"
                    />

                    <p className="mt-3 font-extrabold">{p.name}</p>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {rows.map(({ label, fn }) => (
                <tr key={label} className="border-t">
                  <th className="bg-panel p-4 text-xs">{label}</th>

                  {items.map((p: Product) => (
                    <td key={p.id} className="p-4 text-slate-600">
                      {fn(p)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="mt-12 rounded-3xl bg-panel py-16 text-center">
          <Scale className="mx-auto text-violet" />

          <p className="mt-4 font-bold">Your comparison is empty.</p>

          <Link
            href="/shop"
            className="mt-3 inline-block text-sm font-bold text-violet"
          >
            Explore products →
          </Link>
        </div>
      )}
    </section>
  );
}

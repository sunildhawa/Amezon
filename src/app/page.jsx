"use client";

import { useContext, useState } from "react";
import { StoreContext } from "./context/context";
import ProductCard from "./components/ProductCart";

export default function HomePage() {
  const { product } = useContext(StoreContext);
  const [cat, setCat] = useState("All");

  if (!product || product.length === 0) {
    return <p className="p-6 text-center">Loading products...</p>;
  }

  // ✅ Create categories correctly
  const categories = [
    "All",
    ...new Set(product.map((item) => item.category))
  ];

  // ✅ Filter products
  const filtered =
    cat === "All"
      ? product
      : product.filter((item) => item.category === cat);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Categories */}
      <ul className="flex flex-wrap justify-center gap-4 mb-6">
        {categories.map((catItem) => (
          <li
            key={catItem}
            onClick={() => setCat(catItem)}
            className={`px-4 py-2 rounded-full cursor-pointer border
              ${
                cat === catItem
                  ? "bg-black text-white"
                  : "bg-white text-black hover:bg-gray-100"
              }`}
          >
            {catItem}
          </li>
        ))}
      </ul>

      {/* Heading */}
      <h1 className="text-2xl font-bold mb-6 text-center">
        Our Products
      </h1>

      {/* Product Grid */}
      <div className="grid justify-center grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

"use client";

import { StoreContext } from "@/app/context/context";
import { useContext } from "react";
import Image from "next/image";

export default function ProductDetailsPage() {
  const { cart, addToCart } = useContext(StoreContext);

  return (
    <div className="min-h-screen bg-[#FBFBFB] text-[#1D1D1F] p-4 md:p-12">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 border-b border-gray-200 pb-6">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight">Shopping Bag</h1>
            <p className="text-gray-500 mt-2">Check out your selected items and proceed to checkout.</p>
          </div>
          <span className="text-sm font-medium text-gray-400 mt-4 md:mt-0">
            {cart.length} ITEMS
          </span>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 bg-white rounded-3xl border border-dashed border-gray-300">
            <div className="text-5xl mb-4">🛍️</div>
            <p className="text-xl text-gray-400 font-medium">Your bag is empty.</p>
            <button className="mt-6 text-blue-600 font-semibold hover:underline">Continue Shopping</button>
          </div>
        ) : (
          /* Grid Layout for modern look */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {cart.map((item, index) => (
              <div
                key={index}
                className="group relative flex flex-col sm:flex-row bg-white rounded-[24px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:border-gray-200 transition-all duration-500"
              >
                {/* Image Section with Overlay */}
                <div className="relative w-full sm:w-48 h-56 sm:h-auto bg-gray-50 flex items-center justify-center overflow-hidden">
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    className="object-contain p-6 group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-white/80 backdrop-blur-md px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest shadow-sm">
                    New
                  </div>
                </div>

                {/* Details Section */}
                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h2 className="text-xl font-bold text-gray-900 line-clamp-1">{item.title}</h2>
                    </div>
                    
                    <p className="text-2xl font-black text-gray-900 mt-2">
                      ₹{item.price.toLocaleString()}
                    </p>
                    
                    <p className="text-gray-500 text-sm mt-3 line-clamp-2 leading-relaxed">
                      {item.description || "Designed for ultimate comfort and durability in daily use."}
                    </p>

                    <div className="flex items-center gap-4 mt-4">
                       <span className="flex items-center text-xs font-bold bg-yellow-100 text-yellow-700 px-2 py-1 rounded">
                         ★ 4.5
                       </span>
                       <span className="text-xs text-gray-400 font-medium">FREE DELIVERY</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 mt-6">
                    <button
                      onClick={() => addToCart(item)}
                      className="flex-1 py-3 bg-gray-900 text-white rounded-xl font-bold text-sm hover:bg-black active:scale-95 transition-all shadow-lg shadow-gray-200"
                    >
                      Add Again
                    </button>
                    <button
                      onClick={() => alert(`Buying ${item.title}`)}
                      className="px-6 py-3 border-2 border-gray-900 text-gray-900 rounded-xl font-bold text-sm hover:bg-gray-900 hover:text-white active:scale-95 transition-all"
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
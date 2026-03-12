"use client";

import { StoreContext } from "@/app/context/context";
import { useContext } from "react";
import Image from "next/image";
import Link from "next/link";

export default function AddToCartPage() {
  const { ToCart, removeHandler, increaseQty, decreaseQty } = useContext(StoreContext);

  const totalPrice = ToCart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="min-h-screen bg-[#f8f9fa] py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8 tracking-tight">
          Shopping Cart <span className="text-gray-400 text-xl font-medium">({ToCart.length} items)</span>
        </h1>

        {ToCart.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100">
             <div className="text-6xl mb-4">🛒</div>
            <h2 className="text-2xl font-semibold text-gray-800">Your cart is empty</h2>
            <p className="text-gray-500 mt-2 mb-6">Looks like you haven't added anything yet.</p>
            <Link href="/" className="px-8 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition-all">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left: Cart Items List */}
            <div className="lg:col-span-2 space-y-4">
              {ToCart.map((item) => (
                <div
                  key={item.id}
                  className="group relative flex items-center bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-transparent hover:border-gray-200 transition-all"
                >
                  {/* Image Section */}
                  <div className="relative h-24 w-24 sm:h-32 sm:w-32 flex-shrink-0 overflow-hidden rounded-xl bg-gray-50 border border-gray-100">
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      fill
                      className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Details Section */}
                  <div className="ml-4 sm:ml-6 flex flex-1 flex-col">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 leading-tight">
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1 line-clamp-1 max-w-[250px]">
                          {item.description || "Premium quality product."}
                        </p>
                      </div>
                      <p className="text-lg font-bold text-gray-900">
                        ₹{(item.price * item.qty).toLocaleString()}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      {/* Modern Quantity Controls */}
                      <div className="flex items-center border border-gray-200 rounded-full p-1 bg-gray-50">
                        <button
                          onClick={() => decreaseQty(item.id)}
                          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white hover:shadow-sm transition-all text-gray-600"
                        >
                          −
                        </button>
                        <span className="w-10 text-center font-medium text-gray-800">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => increaseQty(item.id)}
                          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white hover:shadow-sm transition-all text-gray-600"
                        >
                          +
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeHandler(item.id)}
                        className="text-sm font-medium text-red-500 hover:text-red-600 flex items-center gap-1"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="Refined-Trash-Icon-Path-Here" />
                        </svg>
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right: Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 sticky top-8">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
                
                <div className="space-y-4 border-b border-gray-100 pb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>₹{totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="text-green-600 font-medium">FREE</span>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex justify-between items-baseline mb-6">
                    <span className="text-gray-900 font-bold text-xl">Total</span>
                    <div className="text-right">
                      <p className="text-2xl font-black text-gray-900">₹{totalPrice.toLocaleString()}</p>
                      <p className="text-xs text-gray-400 mt-1">(Inclusive of all taxes)</p>
                    </div>
                  </div>

                  <button className="w-full bg-black text-white py-4 rounded-2xl font-bold text-lg hover:bg-zinc-800 transition-all active:scale-[0.98] shadow-lg shadow-gray-200">
                    Checkout Now
                  </button>
                  
                  <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
                    🛡️ Secure SSL Checkout
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
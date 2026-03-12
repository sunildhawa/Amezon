"use client";

import Link from "next/link";
import { useContext } from "react";
import { StoreContext } from "../context/context";

export default function Header() {
  const { ToCart } = useContext(StoreContext);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-gray-950/80 backdrop-blur-md text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* 🚀 Brand Logo */}
          <div className="flex-shrink-0">
            <Link 
              href="/" 
              className="text-2xl font-black tracking-tighter hover:opacity-80 transition-opacity"
            >
              MY<span className="text-yellow-400">SHOP</span>
            </Link>
          </div>

          {/* 🧭 Central Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {["Home", "About", "Contact"].map((item) => (
              <Link
                key={item}
                href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                className="text-sm font-medium text-gray-300 hover:text-white hover:scale-105 transition-all"
              >
                {item}
              </Link>
            ))}
          </nav>

          {/* 🛒 Right Side Action (Cart) */}
          <div className="flex items-center gap-4">
            <Link
              href="/addToCart/id"
              className="group relative flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-5 py-2 rounded-full transition-all active:scale-95"
            >
              <span className="text-lg group-hover:rotate-12 transition-transform">🛒</span>
              <span className="hidden sm:inline font-semibold text-sm">Bag</span>
              
              {/* Dynamic Badge */}
              {ToCart.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-yellow-400 text-[10px] font-bold text-black ring-2 ring-gray-950 animate-in zoom-in duration-300">
                  {ToCart.length}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button (Optional visual) */}
            <div className="md:hidden text-2xl cursor-pointer">☰</div>
          </div>

        </div>
      </div>
    </header>
  );
}
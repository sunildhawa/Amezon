import Image from "next/image";
import Link from "next/link";
import { useContext } from "react";
import { StoreContext } from "../context/context";

export default function ProductCard({ item }) {
  const {CartDetails,addToCart} = useContext(StoreContext)
  return (
    <div className="w-[260px] mx-auto group bg-white rounded-2xl border shadow-sm hover:shadow-lg transition duration-300 overflow-hidden">
      
      {/* Image */}
      <div className="relative h-56 bg-gray-100 flex items-center justify-center">
        <Link href={`/product/${item.id}`}>
          <Image
            onClick={()=> CartDetails(item.id)}
            src={item.thumbnail}
            alt={item.title}
            width={220}
            height={220}
            className="object-contain group-hover:scale-105 transition duration-300"
          />
        </Link>
      </div>

      {/* Content */}
      <div className="p-4">
        <h2 className="text-sm font-semibold text-gray-800 line-clamp-2">
          {item.title}
        </h2>

        <div className="flex items-center justify-between mt-3">
          <p className="text-lg font-bold text-green-600">
            ₹ {item.price}
          </p>

          <Link
            href={`/addToCart/${item.id}`}
            onClick={()=>addToCart(item.id)}
            className="text-sm font-medium text-white bg-black px-4 py-1.5 rounded-full hover:bg-gray-800 transition"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}

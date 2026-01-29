import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

/* -------- SIZE TABS -------- */
const sizeTabs = [
  "Single",
  "KingSingle",
  "Double",
  "Queen",
  "King",
  "SuperKing",
  "Koala x Bluey",
  "Bundles (Save 10%)"
];

/* -------- PRODUCTS -------- */
export const Products = [
  {
    id: 1,
    badge: "Most luxurious",
    title: "Koala Luxe Mattress",
    discription: "Redefining luxury sleep, with cashmere & copper Kloudcell®.",
    rating: "4.8 (692)",
    sizes: ["Double","Queen", "King", "SuperKing"],
    price: "$2,390",
    img: [
      "https://au.koala.com/cdn/shop/files/Queen_Luxe_Mattress_1_3.webp",
      "https://au.koala.com/cdn/shop/files/King_Luxe_Mattress_1_e4785a41-307e-4f21-a11a-97b23c1009bb.webp?v=1728130954&width=1980",
      "https://au.koala.com/cdn/shop/files/King_Luxe_Mattress_1.jpg?v=1728429475&width=1660", 
    ],
    sizeImages: {
      Double: 0,
      Queen: 0,
      King: 1,
      SuperKing: 2
    }
  },
  {
    id: 2,
    badge: "Most advanced",    
    title: "Koala Plus Mattress",
    discription: "Advanced support & cooling with seasonal and firmness adjustment.",
    rating: "4.8 (1166)",
    sizes: ["Single","KingSingle", "Double","Queen","King"],
    price: "$1,650",
    img: [
      "https://au.koala.com/cdn/shop/files/PlusMattress_4_1_ca134414-61db-43f8-8835-51271efe47df.jpg?v=1728227443&width=1980",
      "https://au.koala.com/cdn/shop/files/Single-PlusMattress_1_1_52cb7cb9-14c3-445e-bdb7-3fd2c60f8eb1.jpg?v=1728133944&width=1980", 
      "https://au.koala.com/cdn/shop/files/KingSinglePlusMattress_2_1_07e8edda-a90e-4b90-a5aa-5e999c348499.jpg?v=1728962866&width=1980",
      "https://au.koala.com/cdn/shop/files/King_Plus_Mattress_1.webp?v=1728131761&width=3840"
    ],
    sizeImages: {
      Double: 0,
      Queen: 0,
      Single: 1,
      KingSingle: 2,
      King: 3
    }
  },
  {
    id: 3,
    badge: "Most awarded",
    title: "Koala Mattress",
    discription: "Australia's top-rated mattress, enhanced support and comfort.",
    rating: "4.8 (2607)",
    sizes: ["Single", "KingSingle","Double", "Queen","King"],
    price: "$1,249",
    img: [
      "https://au.koala.com/cdn/shop/files/AU_-_The_New_Koala_Mattress_-_Double_-_1_14cc7b35-b07f-4cd8-b9e8-6263a0327b84.webp?v=1728130488&width=3840",
      "https://au.koala.com/cdn/shop/files/SingleKoalaMattress_2.jpg?v=1728425883&width=1920",
      "https://au.koala.com/cdn/shop/files/KingSingleKoalaMattress_1_1.webp?v=1728891215&width=1820",
      "https://au.koala.com/cdn/shop/files/KingKoalaMattress_1_1_c81911c0-6b7d-4af3-bc04-0826d92a3a64.jpg?v=1728130656&width=1820"
    ],
    sizeImages: {
      Double: 0,
      Queen: 0,
      Single: 1,
      KingSingle: 2,
      King: 3,
    }
  },
  {
    id: 4,
    badge: "Most affordable",
    title: "Koala SE Mattress",
    discription: "Cloud-like comfort at a price that will have you smiling in your sleep. ",
    rating: "4.8 (759)",
    sizes: ["Single", "KingSingle","Double", "Queen","King"],
    price: "$950",
    img: [
      "https://au.koala.com/cdn/shop/files/SEMattress_12_1.jpg",
      "https://au.koala.com/cdn/shop/files/SEMattress_13_1_2fa3be50-2679-42cc-b590-f80e2abb472b.jpg?v=1728892614&width=1820",
      "https://au.koala.com/cdn/shop/files/King_LS0_Mattress_1_deaa44d1-16cd-4333-a8d6-3db508df3153.webp?v=1728131746&width=3840"
    ],
    sizeImages: {
      Double: 0,
      Queen: 0,
      Single: 1,
      KingSingle: 1,
      King: 2,
    }
  },
];

export default function Mattresses() {
  const [activeSize, setActiveSize] = useState("Double");
  const navigate = useNavigate();

  // Filter products based on active size
  const filteredProducts =
    activeSize === "Double"
      ? Products
      : Products.filter((p) => p.sizes.includes(activeSize));

  return (
    <section className="w-full min-h-screen px-4 sm:px-6 lg:px-10 py-10">

    {/* Rating */}
   <div className="flex items-center justify-center gap-2 mb-4">
  <div className="text-black text-2xl">
    ★★★★★
  </div>
  <span className="text-l  text-[#60605d] font-semibold ">
    500,000+ happy customers
  </span>
</div>

    <h1 className="text-2xl md:text-4xl font-bold mb-6 text-center">
       Australia&apos;s most awarded mattress brand
    </h1>

      {/* -------- SIZE TABS -------- */}
      <div className="flex flex-wrap gap-5 mb-10 justify-center ">
        {sizeTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveSize(tab)}
            className={`px-4 py-2 rounded-2xl text-sm border-none font-semibold
              ${activeSize === tab
                ? "bg-[#6b705c] text-white"
                : "bg-[#f7f7f3] text-gray-700"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* -------- PRODUCTS GRID -------- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map((p) => (
          <div
            key={p.id}
            className="flex flex-col h-full rounded-xl bg-white shadow-sm hover:shadow-md transition"
          >
            {/* IMAGE WITH MULTIPLE IMAGES */}
            <div className="relative w-full h-56 rounded-xl overflow-hidden">
              <span className="absolute top-3 left-3 bg-black/70 text-white text-xs px-3 py-1 rounded-md z-10">
                {p.badge}
              </span>

              {/* Dynamic image based on selected size */}
              <img
                src={p.img[p.sizeImages[activeSize] ?? 0]}
                alt={p.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* CONTENT */}
            <div className="flex flex-col flex-1 p-4 space-y-2">
              <p className="text-sm text-black">
                ★★★★★ <span className="text-gray-700">{p.rating}</span>
              </p>

              <h3 className="font-semibold text-lg">{p.title}</h3>

              <p className="description text-sm text-gray-600">{p.discription}</p>
              <p className="font-semibold text-s">{p.price}</p>

              {/* BUTTON */}
              <div className="mt-auto">
                <button
                  onClick={() => navigate(`/products/${p.id}`)}
                  className="w-full bg-black text-white py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition "
                >
                  Shop Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

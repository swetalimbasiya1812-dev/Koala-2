import React from "react";

const categories = [
  {
    id: 1,
    title: "Mattresses",
    image:"//au.koala.com/cdn/shop/collections/Queen_Plus_Mattress_11_1.webp",

  },
  {
    id: 2,
    title: "Sofa Beds",
    image:"//au.koala.com/cdn/shop/collections/KSB_4G_OB_Q_12_6371ab10-99f0-4ced-a487-6ec3129ed3ea.png",
    badge: "Upgraded",
  },
  {
    id: 3,
    title: "Bed Bases",
    image:"//au.koala.com/cdn/shop/collections/Kirribilli_Bed_Base_Queen_10_1.webp",
  },
  {
    id: 4,
    title: "Sofas",
    image:"//au.koala.com/cdn/shop/collections/TMS_G1_BA_Covers_2S_CH_R_4.png",



  },
];

export default function Categories() {
  return (
    <section className="bg-white py-12">
      <div className="max-w-8xl mx-auto px-12">
        {/* Heading */}
        <h2 className="text-4xl font-bold mb-8">Categories</h2>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((item) => (
            <div key={item.id}>
              <div className="relative bg-[#f7f7f3] rounded-2xl p-6 flex items-center justify-center min-h-[260px] transition hover:shadow-md">
                
                {/* Badge */}
                {item.badge && (
                  <span className="absolute top-4 left-4 bg-lime-300 text-sm font-medium px-3 py-1 rounded-md">
                    {item.badge}
                  </span>
                )}

                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="max-h-75 object-contain"
                />
              </div>

              {/* Title */}
              <p className="mt-4 text-lg font-medium">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

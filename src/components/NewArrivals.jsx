import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

/* ------------------ TABS ------------------ */
const tabs = [
  "Featured",
  "Living Room",
  "Bedroom"
];

/* ------------------ PRODUCTS ------------------ */
const products = [
  {
    title: "Wanda Sofa Bed [2nd Gen]",
    price: "$3,290",
    rating: "4.8 (269)",
    badge: "Upgraded",
    images: [
      "	https://au.koala.com/cdn/shop/files/WSB_1.5G_BA_10.png?v=1765431674&width=533",
      "https://au.koala.com/cdn/shop/files/WSB_1.5G_OB_1.jpg?v=1765840334&width=533",
      "https://au.koala.com/cdn/shop/files/WSB_1.5G_MM_10.png?v=1765841071&width=533",
      "https://au.koala.com/cdn/shop/files/WSB_1.5G_PM_10.png?v=1765430385&width=533",
      "https://au.koala.com/cdn/shop/files/WSB_1.5G_MF_10.png?v=1765431322&width=533"
    ],
    hoverimages: [
      "https://au.koala.com/cdn/shop/files/WSB_1.5G_BA_1.jpg?v=1765843969&width=533",
      "https://au.koala.com/cdn/shop/files/WSB_1.5G_OB_10.png?v=1765431566&width=533",
      "https://au.koala.com/cdn/shop/files/WSB_1.5G_MM_1.jpg?v=1765841067&width=533",
      "https://au.koala.com/cdn/shop/files/WSB_1.5G_PM_1.jpg?v=1765841124&width=533",
      "https://au.koala.com/cdn/shop/files/WSB_1.5G_MF_1.jpg?v=1765843891&width=533"
    ],

    colors: ["#8B5E3C", "#1c3a0d", "#271d1a", "#6D4C41", "#9E9E9E",],

  },
  {
    title: "Koala x Bluey Snoozytime Bed Base",
    price: "From $790",
    badge: "Limited Edition",
    tag: "New",
    images: [
      "https://au.koala.com/cdn/shop/files/BLUEY_BED_B_10.png?v=1760659351&width=533",
      "https://au.koala.com/cdn/shop/files/BLUEY_BED_C_10.png?v=1760593438&width=533",
      "https://au.koala.com/cdn/shop/files/BLUEY_BED_F_10.png?v=1760659246&width=533",
      "https://au.koala.com/cdn/shop/files/BLUEY_BED_WL_10_bfd60f62-b90a-4331-9715-dafad11fbb0c.png?v=1760659485&width=533"
    ],
    hoverimages: [
      "https://au.koala.com/cdn/shop/files/BLUEY_BED_B_1.png?v=1760659360&width=533",
      "https://au.koala.com/cdn/shop/files/BLUEY_BED_C_1.png?v=1760593439&width=533",
      "https://au.koala.com/cdn/shop/files/BLUEY_BED_F_1.png?v=1760659256&width=533",
      "https://au.koala.com/cdn/shop/files/BLUEY_BED_WL_1.png?v=1760659448&width=533"
    ],
    colors: ["#8BB0D9", "#F2B680", "#E58F7D", "#8FB5A1"],
  },
  {
    title: "Koala x Bluey Snoozytime Mattress",
    price: "$490",
    badge: "Limited Edition",
    tag: "New",
    images: [
      "	https://au.koala.com/cdn/shop/files/BLUEY_MATT_B_1.png?v=1760668357&width=533",
      "https://au.koala.com/cdn/shop/files/MATT_BLUEY_C_1.png?v=1760668457&width=533",
      "https://au.koala.com/cdn/shop/files/BLUEY_MATT_F_1.png?v=1760668506&width=533",
      "https://au.koala.com/cdn/shop/files/BLUEY_MATT_WL_1.png?v=1760668548&width=533"
    ],
    colors: ["#8BB0D9", "#F2B680", "#E58F7D", "#8FB5A1"],
  },
  {
    title: "Koala x Bluey Playtime Sofa Bed",
    price: "From $2,090",
    badge: "Limited Edition",
    tag: "New",
    images: [
      "https://au.koala.com/cdn/shop/files/KSB_BLUEY_P_Q_12.png?v=1759895196&width=533",
      "https://au.koala.com/cdn/shop/files/KSB_BLUEY_TC_Q_14.png?v=1759895712&width=533",

      "https://au.koala.com/cdn/shop/files/KSB_BLUEY_K_Q_1.png?v=1759897399&width=533"
    ],
    hoverimages: [
      "https://au.koala.com/cdn/shop/files/KSB_BLUEY_P_Q_1.png?v=1759895204&width=533",
      "https://au.koala.com/cdn/shop/files/KSB_BLUEY_TC_Q_1.png?v=1759895729&width=533",
      "https://au.koala.com/cdn/shop/files/KSB_BLUEY_K_Q_15.png?v=1759897388&width=533"
    ],
    colors: ["#BCAAA4", "#7E9E90", "#8D6E63"],
  },
  {
    title: "Koala x Bluey SnoozyTime Pillow",
    price: "From $90",
    badge: "Limited Edition",
    tag: "New",
    images: [
      "https://au.koala.com/cdn/shop/files/BLUEY_PILLOW_FQ_8.png?v=1760669063&width=533",
      "https://au.koala.com/cdn/shop/files/BLUEY_PILLOW_TB_7.png?v=1760669154&width=533"
    ],
    hoverimages: [
      "https://au.koala.com/cdn/shop/files/BLUEY_PILLOW_FQ_1.png?v=1760669077&width=533",
      "https://au.koala.com/cdn/shop/files/BLUEY_PILLOW_TB_1.png?v=1760669164&width=533"
    ],
    colors: ["#D8D2C7", "#C9C1B4"],
  },
  {
    title: "Koala x Bluey Snuggletime Throw",
    price: "From $100",
    badge: "Limited Edition",
    tag: "New",
    images: [
      "https://au.koala.com/cdn/shop/files/BLUEY_THROW_KIMJIM_6.png?v=1763700059&width=533",
      "https://au.koala.com/cdn/shop/files/BLUEY_THROW_GREENIE_7.png?v=1762400254&width=533",
      "https://au.koala.com/cdn/shop/files/BLUEY_THROW_BOBO_6_5c50fe3f-4e31-45ca-b8c4-8ac800d88c97.png?v=1762400298&width=533"
    ],
    hoverimages: [
      "https://au.koala.com/cdn/shop/files/BLUEY_THROW_KIMJIM_1.png?v=1762394320&width=533",
      "https://au.koala.com/cdn/shop/files/BLUEY_THROW_GREENIE_1.png?v=1762400255&width=533",
      "https://au.koala.com/cdn/shop/files/BLUEY_THROW_BOBO_1_e5894b39-9548-4c0f-930c-31783c76eb04.png?v=1762400299&width=533",

    ],
    colors: ["#D8D2C7", "#6B6F54", "#e87963"],
  },
  {
    title: "Koala x Bluey Snuggletime Cushino",
    price: "From $60",
    badge: "Limited Edition",
    tag: "New",
    images: [
      "https://au.koala.com/cdn/shop/files/BLUEY_CUSHION_KIMJIM.png?v=1762401403&width=533",
      "https://au.koala.com/cdn/shop/files/BLUEY_CuSHION_GREENIE.png?v=1762401403&width=533",
      "https://au.koala.com/cdn/shop/files/BLUEY_CuSHION_BOBO.png?v=1762401403&width=533"
    ],
    hoverimages: [
      "https://au.koala.com/cdn/shop/files/BLUEY_CUSHION_KIMJIM_1.png?v=1762217842&width=533",
      "https://au.koala.com/cdn/shop/files/BLUEY_CUSHION_GREENIE_1.png?v=1762218155&width=533",
      "https://au.koala.com/cdn/shop/files/BLUEY_CuSHION_BOBO_1.png?v=1762218314&width=533"
    ],
    colors: ["#D8D2C7", "#998b8b", "#d66b56"],
  },

];

/* ------------------ COMPONENT ------------------ */
export default function NewArrivals() {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedColor, setSelectedColor] = useState({});

  return (
    <section className="mx-auto px-4 py-8 md:px-12">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl md:text-4xl font-bold">NewArrivals</h2>
        <a href="#" className="text-sm underline">
          See all
        </a>
      </div>

      {/* Tabs */}
      <div className="mb-6 flex gap-2 overflow-x-auto">
        {tabs.map((tab, i) => (
          <button
            key={i}
            onClick={() => setActiveTab(i)}
            className={`px-5 py-2  text-sm whitespace-nowrap  transition
              ${activeTab === i
                ? "bg-black text-white"
                : "bg-white text-black hover:bg-gray-100"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Carousel */}
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        spaceBetween={20}
        slidesPerView={1.2}
        breakpoints={{
          640: { slidesPerView: 2.2 },
          1024: { slidesPerView: 4 },
        }}
      >
        {products.map((p, i) => {
          const selectedIdx = selectedColor[i] ?? 0;

          const mainImage = p.images[selectedIdx] || p.images[0];
          const hoverImage =
            p.hoverimages?.[selectedIdx] || p.hoverimages?.[0];

          const hasHover = Boolean(hoverImage);

          return (
            <SwiperSlide key={i}>
              <div className="relative overflow-hidden">
                {/* Badge */}
                {p.badge && (
                  <span className="absolute z-10 top-4 left-4 bg-pink-100 px-3 py-1 text-xs font-semibold rounded-md">
                    {p.badge}
                  </span>
                )}
                {/* Tag */}
                {p.tag && (
                  <span className="absolute z-10 top-4 right-40 bg-orange-200 text-black px-3 py-1 text-xs font-semibold rounded-md">
                    {p.tag}
                  </span>
                )}

                {/* Image */}
                <div
                  className={`relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-100 ${hasHover ? "group" : ""
                    }`}
                >
                  <img
                    src={mainImage}
                    alt={p.title}
                    className={`h-full w-full object-cover transition-opacity duration-300 ${hasHover ? "group-hover:opacity-0" : ""
                      }`}
                  />

                  {hasHover && (
                    <img
                      src={hoverImage}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  )}
                </div>

                {/* Details */}
                <div className="p-4 space-y-1">
                  <p className="text-sm text-black">
                    ★★★★★ <span>{p.rating}</span>
                  </p>
                  <h3 className="font-semibold text-base">{p.title}</h3>
                  <p className="text-sm text-gray-600">{p.desc}</p>
                  <p className="font-medium">{p.price}</p>

                  {/* Color Picker */}
                  {p.colors?.length > 0 && (
                    <div className="flex gap-2 pt-2">
                      {p.colors.map((color, idx) => (
                        <button
                          key={idx}
                          onClick={() =>
                            setSelectedColor((prev) => ({
                              ...prev,
                              [i]: idx,
                            }))
                          }
                          className={`h-6 w-6 rounded-full border transition ${selectedColor[i] === idx
                              ? "ring-2 ring-black ring-offset-2"
                              : "border-gray-300"
                            }`}
                          style={{ backgroundColor: color }}
                        />

                      ))}
                    </div>
                  )}
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </section>
  );
}

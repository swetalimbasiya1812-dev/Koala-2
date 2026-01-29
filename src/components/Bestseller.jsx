import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function Bestsellers() {
  const [tabs, setTabs] = useState([]);
  const [products, setProducts] = useState([]);
  const [activeTab, setActiveTab] = useState(0);
  const [selectedColor, setSelectedColor] = useState({});
  const [loading, setLoading] = useState(true);

  /* ------------------ FETCH DATA ------------------ */
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [tabsRes, productsRes] = await Promise.all([
          fetch("http://localhost:8000/tabs"),
          fetch("http://localhost:8000/products"),
        ]);

        const tabsData = await tabsRes.json();
        const productsData = await productsRes.json();

        setTabs(tabsData);
        setProducts(productsData);
      } catch (err) {
        console.error("Failed to load data", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <p className="p-8 text-center">Loading products...</p>;
  }

  return (
    <section className="mx-auto px-4 py-8 md:px-12">
      {/* ------------------ HEADER ------------------ */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl md:text-4xl font-bold">Bestsellers</h2>
        <a href="#" className="text-sm underline">
          See all
        </a>
      </div>

      {/* ------------------ TABS ------------------ */}
      <div className="mb-6 flex gap-2 overflow-x-auto">
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(i)}
            className={`px-5 py-2 rounded-full text-sm border transition ${
              activeTab === i
                ? "bg-black text-white"
                : "bg-white hover:bg-gray-100"
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* ------------------ CAROUSEL ------------------ */}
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
          const mainImage = p.images?.[selectedIdx] || p.images?.[0];
          const hoverImage =
            p.hoverimages?.[selectedIdx] || p.hoverimages?.[0];

          return (
            <SwiperSlide key={i}>
              <div className="relative">
                {/* BADGE */}
                {p.badge && (
                  <span className="absolute z-10 top-4 left-4 bg-gray-300 px-3 py-1 text-xs font-semibold rounded-md">
                    {p.badge}
                  </span>
                )}

                {/* IMAGE */}
                <div
                  className={`relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-100 ${
                    hoverImage ? "group" : ""
                  }`}
                >
                  <img
                    src={mainImage}
                    alt={p.title}
                    className={`h-full w-full object-cover transition-opacity duration-300 ${
                      hoverImage ? "group-hover:opacity-0" : ""
                    }`}
                  />

                  {hoverImage && (
                    <img
                      src={hoverImage}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  )}
                </div>

                {/* CONTENT */}
                <div className="p-4 space-y-1">
                  <p className="text-sm">★★★★★ {p.rating}</p>
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="text-sm text-gray-600">{p.desc}</p>
                  <p className="font-medium">{p.price}</p>

                  {/* COLORS */}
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
                          className={`h-6 w-6 rounded-full border ${
                            selectedColor[i] === idx
                              ? "ring-2 ring-black ring-offset-2"
                              : ""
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

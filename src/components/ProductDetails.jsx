// src/components/ProductDetails.jsx
import React, { useState } from "react";
import { FiChevronLeft, FiChevronRight, FiZoomIn } from "react-icons/fi";
import { AiFillStar } from "react-icons/ai";
import { CiCalendar } from "react-icons/ci";
import { HiOutlineTruck } from "react-icons/hi";
import { GoShieldCheck } from "react-icons/go"; 

import { useCart } from "./cartContext";

import CartModal from "./CartModal";

export function ProductDetails({ product }) {
  const { addToCart } = useCart();
  /* ---------------- DEFAULT SIZE (QUEEN FIRST) ---------------- */
  const defaultSize = product.sizes.includes("Queen")
    ? "Queen"
    : product.sizes[0];

  /* ---------------- DEFAULT IMAGE FOR SIZE ---------------- */
  const defaultImage =
    product.sizeImages && product.sizeImages[defaultSize] !== undefined
      ? product.sizeImages[defaultSize]
      : 0;

  /* ---------------- STATE ---------------- */
  const [activeSize, setActiveSize] = useState(defaultSize);
  const [activeImage, setActiveImage] = useState(defaultImage);
  const [showModal, setShowModal] = useState(false);

  /* ---------------- IMAGE CONTROLS ---------------- */
  const nextImage = () => {
    setActiveImage((prev) =>
      prev === product.img.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setActiveImage((prev) =>
      prev === 0 ? product.img.length - 1 : prev - 1
    );
  };

  /* ---------------- SIZE CLICK ---------------- */
  const handleSizeClick = (size) => {
    setActiveSize(size);

    if (product.sizeImages && product.sizeImages[size] !== undefined) {
      setActiveImage(product.sizeImages[size]);
    } else {
      setActiveImage(0);
    }
  };

  return (
    <div className="max-w-9xl mx-auto px-4 py-6 pl-14">
      {/* Breadcrumb */}
      <p className="text-sm text-gray-500 mb-4">
        Home › Mattresses ›{" "}
        <span className="text-gray-800">{product.title}</span>
      </p>

      {/*  Custom grid: image big, details small */}
      <div className="grid grid-cols-1 lg:grid-cols-[65%_30%] gap-9 ">
        {/* ================= IMAGE SECTION ================= */}
        <div className="relative">
          {product.badge && (
            <span className="absolute top-4 left-4 z-10 bg-[#4b5d52] text-white text-xs font-semibold px-3 py-1 rounded-full">
              {product.badge}
            </span>
          )}

          <img
            src={product.img[activeImage]}
            alt={product.title}
            className="w-full h-[550px] object-cover rounded-xl"
          />

          {product.img.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white w-10 h-10 rounded-full shadow flex items-center justify-center"
              >
                <FiChevronLeft />
              </button>

              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white w-10 h-10 rounded-full shadow flex items-center justify-center"
              >
                <FiChevronRight />
              </button>
            </>
          )}

          <button className="absolute top-4 right-4 bg-white w-10 h-10 rounded-full shadow flex items-center justify-center">
            <FiZoomIn />
          </button>

          {/* Thumbnails */}
          <div className="flex gap-3 mt-4">
            {product.img.map((img, index) => (
              <img
                key={index}
                src={img}
                alt="thumbnail"
                onClick={() => setActiveImage(index)}
                className={`w-20 h-20 object-cover rounded-lg cursor-pointer border transition ${
                  activeImage === index
                    ? "border-black"
                    : "border-gray-200 hover:border-gray-400"
                }`}
              />
            ))}
          </div>
        </div>

        {/* ================= DETAILS SECTION ================= */}
        <div className="lg">
          {/* Rating */}
          <div className="flex items-center gap-2 mb-2">
            <div className="flex text-black">
              {[...Array(5)].map((_, i) => (
                <AiFillStar key={i} />
              ))}
            </div>
            <span className="text-sm text-gray-600">
              {product.rating}
            </span>
          </div>

          <h1 className="text-xl font-bold mb-3">
            {product.title}
          </h1>

          <p className="description text-sm text-gray-600">
            {product.discription}
          </p>

          <p className="text-m font-semibold mb-2 ">
            {product.price}
          </p>

          {/* Size Selector */}
          <div className="mb-4">
            <p className="font-medium mb-2">
              Size:{" "}
              <span className="font-semibold">{activeSize}</span>
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => handleSizeClick(size)}
                  className={`border rounded-lg py-3 text-sm font-medium transition ${
                    activeSize === size
                      ? "border-black"
                      : "border-gray-300 hover:border-gray-500"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Cart */}
          <button
          onClick={() => {
  addToCart(product, activeSize, product.sizeImages[activeSize] ?? 0);
  setShowModal(true);
}}

            className="w-full bg-[#5a5f4e] hover:bg-[#6b705c] text-white py-4 rounded-full text-lg font-medium mb-6"
          >
            Add to cart · {product.price}
          </button>

          {/* Benefits */}
         <div className="flex flex-wrap gap-4 text-sm text-gray-700">
  <span className="flex items-center gap-1">
    <CiCalendar className="text-base" />
    120-day trial
  </span>

  <span className="flex items-center gap-1">
    <HiOutlineTruck className="text-base" />
    Fast & free delivery
  </span>

  <span className="flex items-center gap-1">
    <GoShieldCheck className="text-base" />
    10-year warranty
  </span>
</div>
        </div>
      </div>

      {/* ================= CART MODAL ================= */}
      {showModal && (
        <CartModal
          product={product}
          size={activeSize}
          activeImage={activeImage}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}

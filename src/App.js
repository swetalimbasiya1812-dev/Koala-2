import React from "react";
import { BrowserRouter as Router, Routes, Route, useParams } from "react-router-dom";

// Components
import TopBar from "./components/TopBar";
import Navbar from "./components/navbar";
import ReviewsBar from "./components/ReviewsBar";
import Banner from "./components/Banner";
import Icons from "./components/Icons";
import Categories from "./components/categories";
import Bestseller from "./components/Bestseller";
import LogoShowcase from "./components/LogCarousel";
import MattressQuizBanner from "./components/QuizBanner";
import NewArrivals from "./components/NewArrivals";
import Mattresses from "./components/MostAwarded"; // Mattresses page
import CardScroller from "./components/why";
import FAQSection from "./components/FAQs";
import Subscribe from "./components/Subscribe";
import { Footer } from "./components/Footer";
import Home from "./components/Home";
import { ProductDetails } from "./components/ProductDetails";
import { Products } from "./components/MostAwarded";
import Provider from "./demo/contextHook";
import CartModal from "./components/CartModal";
import { CartProvider } from "./components/cartContext";

// ProductPage wrapper for dynamic routing
function ProductPage() {
  const { id } = useParams();
  const product = Products.find((p) => p.id === parseInt(id));
  return product ? <ProductDetails product={product} /> : <p>Product not found</p>;
}

export default function App() {
  return (
    <CartProvider>
    <Router>
      <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white">
        {/* Common layout */}
        <TopBar className="dark:bg-gray-700" />
        <Navbar />

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products/:id" element={<ProductPage />} />
          <Route path="/mattresses" element={<Mattresses />} />
          <Route path="/demoContext" element={<Provider />} />
          <Route
            path="/cartModal"
            element={
              <CartModal
                product={Products[0]}
                size="Queen"
                activeImage={0}
                onClose={() => {}}
              />
            }
          />
          {/* Add more routes here if needed */}
        </Routes>

        <Footer />
      </div>
    </Router>
    </CartProvider>
  );
}

import React from 'react'
import TopBar from './TopBar'
import Navbar from './navbar'
import ReviewsBar from './ReviewsBar'
import Banner from './Banner'
import Icons from './Icons'
import Categories from './categories'
import Bestseller from "../components/Bestseller";
import LogoShowcase from "../components/LogCarousel";
import Mattresses from "../components/MostAwarded";
import MattressQuizBanner from "../components/QuizBanner";
import NewArrivals from "../components/NewArrivals";
import CardScroller from "../components/why";
import FAQSection from "../components/FAQs";
import Subscribe from "../components/Subscribe";
import OfferPopup from './OfferPopup';


function Home() {
  return (
    <div>
      <OfferPopup/>
      
      <ReviewsBar />
      <Banner />
      <Icons />
      <Categories />
      <Bestseller />
      <LogoShowcase />
      <MattressQuizBanner />
      <NewArrivals />
      <Mattresses />
      <CardScroller />
      <FAQSection />
      <Subscribe />
      
      
    </div>
  )
}

export default Home

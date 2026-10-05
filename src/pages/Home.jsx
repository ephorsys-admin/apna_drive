import React from 'react'
import CarSliding from '../components/homeLanding/CarSliding'
import HomeAbout from '../components/homeLanding/homeAbout'
import BookingBar from '../components/homeLanding/BookingBar'
import Features from '../components/homeLanding/Features'
import TrustedBrands from '../components/homeLanding/TrustedBrands'
import BhubaneswarCarRental from '../components/homeLanding/BhubaneswarCarRental'
import VideoSection from '../components/homeLanding/VideoSection'
import HowItWorks from '../components/homeLanding/HowItWorks'
import Feedback from '../components/homeLanding/Feedback'
import FAQ from '../components/homeLanding/Faq'
import ExploreLocations from '../components/homeLanding/ExploreLocations'
import Hero from '../components/homeLanding/Hero'
import SEO from "../components/SEO";

const Home = () => {
  return (
    <>
      <SEO
        title=" Apna Drive Best Self-Drive Car & Bike Rental in KIIT Bhubaneswar"
        description="Book self-drive car & bike rentals near KIIT, Bhubaneswar with Apna Drive. Hatchbacks, sedans, SUVs & bikes — 12h/24h plans, WhatsApp booking, doorstep delivery."
        url="https://apnadrive.com/"
        canonical="https://apnadrive.com/"
        keywords="car rental bhubaneswar, self drive car rental, rent car bhubaneswar, bike rental bhubaneswar, KIIT car rental"
        schemaType="homepage"
      />
      {/* Hero renders its own entrance animations — no wrapper needed */}
      <Hero />

      <BookingBar />
      <HomeAbout />
      <CarSliding />
      <Features />
      <TrustedBrands />
      <BhubaneswarCarRental />
      <VideoSection />
      <HowItWorks />
      <Feedback />
      <FAQ />
      <ExploreLocations />
    </>
  )
}

export default Home
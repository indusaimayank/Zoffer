import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import Problem from "./components/Problem";
import Solution from "./components/Solution";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import ProductDemo from "./components/ProductDemo";
import Testimonials from "./components/Testimonials";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import StickyWhatsApp from "./components/StickyWhatsApp";
import Chatbot from "./components/Chatbot";

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <TrustBar />
      <Problem />
      <Solution />
      <Features />
      <HowItWorks />
      <ProductDemo />
      <Testimonials />
      <FinalCTA />
      <Footer />
      <StickyWhatsApp />
      <Chatbot />
    </div>
  );
};

export default App;
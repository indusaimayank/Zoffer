import React from "react";
import Navbar from "./components/Navbar";
import HeroFlow from "./components/HeroFlow";

import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import ProductDemo from "./components/ProductDemo";
import Testimonials from "./components/Testimonials";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import StickyWhatsApp from "./components/StickyWhatsApp";
import Chatbot from "./components/Chatbot";
import Loader from "./components/Loader";

const App = () => {
  return (
    <div>
      <Loader />
      <Navbar />
      <HeroFlow />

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
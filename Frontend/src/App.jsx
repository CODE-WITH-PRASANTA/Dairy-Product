import React, { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from "react-router-dom";

import Loader from "./Components/Loader/Loader";
import Topbar from "./Components/Topbar/Topbar";
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer/Footer";
import FloatingIcons from "./Components/FloatingIcons/FloatingIcons";

import Home from "./Pages/Home/Home";
import Contact from "./Components/Contact/Contact";
import FaqMain from "./Components/FaqMain/FaqMain";
import ShopMain from "./Components/ShopMain/ShopMain";

import "./App.css";
import About from "./Pages/About/About";
import Gallery from "./Components/Gallery/Gallery";
import TermAndCondition from "./Components/TermAndCondition/TermAndCondition";
import PrivacyPolicy from "./Components/PrivacyPolicy/PrivacyPolicy";
import ShopDetails from "./Pages/ShopDetails/ShopDetails";

// Scroll To Top
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth"
    });
  }, [pathname]);

  return null;
};

const App = () => {
  return (
    <BrowserRouter>

      {/* Shows only on first visit or refresh */}
      <Loader />

      <ScrollToTop />

      <Topbar />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About/>} />
        <Route path="/gallery" element={<Gallery/>} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faqs" element={<FaqMain />} />

        <Route path="/shop" element={<ShopMain />} />
        <Route path="/shop-details" element={<ShopDetails/>} />

        <Route path="/terms-and-conditions" element={<TermAndCondition/>} />
        <Route path="/privacy-policy" element={<PrivacyPolicy/>} />
      </Routes>

      <Footer />

      <FloatingIcons />

    </BrowserRouter>
  );
};

export default App;
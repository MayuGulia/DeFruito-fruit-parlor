import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MobileBottomCTA from "./components/MobileBottomCTA";
import HomePage from "./pages/HomePage";
import MenuPage from "./pages/MenuPage";
import GiftingPage from "./pages/GiftingPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import GalleryPage from "./pages/GalleryPage";

function App() {
  return (
    <div className="App bg-[#FDFBF7]">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/gifting" element={<GiftingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
        </Routes>
        <Footer />
        <MobileBottomCTA />
      </BrowserRouter>
    </div>
  );
}

export default App;

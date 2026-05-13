// App.jsx
// Root component — assembles the full Serenity showcase page

import Navbar          from "./components/Navbar";
import Footer          from "./components/Footer";
import HeroSection     from "./sections/HeroSection";
import FeaturesSection from "./sections/FeaturesSection";
import PreviewSection  from "./sections/PreviewSection";
import ReviewsSection  from "./sections/ReviewsSection";
import DownloadSection from "./sections/DownloadSection";

export default function App() {
  return (
    <>
      {/* ── Navigation ─────────────────────────────── */}
      <Navbar />

      {/* ── Main content ───────────────────────────── */}
      <main>
        {/* 01 · Hero */}
        <HeroSection />

        {/* 02 · Features */}
        <FeaturesSection />

        {/* 03 · App Preview */}
        <PreviewSection />

        {/* 04 · Testimonials */}
        <ReviewsSection />

        {/* 05 · Download CTA */}
        <DownloadSection />
      </main>

      {/* ── Footer ─────────────────────────────────── */}
      <Footer />
    </>
  );
}

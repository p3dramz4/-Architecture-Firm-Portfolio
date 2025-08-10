import AboutSection from "../components/AboutSection";
import TopSamples from "../components/TopSamples";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const Home = () => {

  const location = useLocation();

  useEffect(() => {
    if (location.hash === "#about-section") {
      const el = document.getElementById("about-section");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);

  return (
    <>
      <div
        id="hero-section"
        className="w-full h-[85vh] bg-cover bg-center relative"
        style={{ backgroundImage: "url('/images/bg.jpeg')" }}>
        <div className="absolute inset-0 bg-black/30 z-0" />

        <div className="flex flex-col justify-center items-center text-orange-300/70 text-shadow-zinc-700 text-shadow-sm text-center px-4 pt-32 h-full">
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold mb-4 drop-shadow ">
            YOUR VISION
            <br />
            OUR PASSION
          </h1>
          <p className="text-base sm:text-lg md:text-xl max-w-xl drop-shadow text-orange-200/70">
            Explore our architectural creations that redefine boundaries.
          </p>
        </div>
      </div>
      <AboutSection />
      <TopSamples />
    </>
  );
};

export default Home;

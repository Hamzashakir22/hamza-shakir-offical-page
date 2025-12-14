import React from "react";
import Navbar from "../Components/Navbar";
import HeroSection from "../Components/HeroSection";
import About from "../Components/About.jsx";
import Skill from "../Components/Skill.jsx";
import Contact from "../Components/Contact";

const SmoothScrollPage = () => {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <About />
      <Skill />
      <Contact />
    </div>
  );
};

export default SmoothScrollPage;

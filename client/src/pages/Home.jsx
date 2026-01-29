import React from "react";
import Hero from "../components/Hero";
import Specialty from "../components/Specialty";
import TopDoctors from "./TopDoctors";
import Baner from "../components/Baner";
import Footer from "../components/Footer";

function Home() {
  return (
    <div className="w-full gap-16 mb-4 flex justify-between max-sm:mt-2 flex-col mt-4 ">
      <Hero />
      <Specialty />
      <TopDoctors />
      <Baner />
    </div>
  );
}

export default Home;

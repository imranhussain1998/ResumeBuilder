import React from "react";
import Banner from "../component/home/Banner";
import Hero from "../component/home/Hero";
import Feature from "../component/home/Feature";
import Testimonial from "../component/home/Testimonial";
import CallToAction from "../component/home/CallToAction";
import Footer from "../component/home/Footer";

const Home = () => {
  return (
    <div>
      <Banner />
      <Hero />
      <Feature />
      <Testimonial />
      <CallToAction />
      <Footer />
    </div>
  );
};

export default Home;

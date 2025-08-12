import React from "react";
import { assets } from "../assets/assets";

const Hero = () => {
  return (
    <div className="flex flex-col sm:flex-row border border-b-gray-400">
      {/* Hero left side */}
      <div className="w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0">
        <div className="text-[#414141]">
          <div className="flex items-center gap-2">
            <p className="md:w-11 w-8 h-[2px] bg-[#414141]"></p>
            <p className="font-medium text-sm md:text-base">Our Best Seller</p>
          </div>
          <h1 className="prata-regular text-3xl sm:py-3 lg:text-5xl leading-relaxed">Latest Arrivals</h1>
          <div className="flex items-center gap-2">
            <p className="font-semibold text-sm md:text-base"> Shop Now</p>
            <p className="md:w-11 w-8 h-[1px] bg-[#414141]"></p>
          </div>
        </div>
      </div>
      {/* hero right side */}
      <img className="w-full sm:w-1/2" src={assets.hero_img}  alt="" />
    </div>
  );
};

export default Hero;

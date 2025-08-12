import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div>
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
        <div>
          <img src={assets.logo} className="w-32 mb-5" alt="" />
          <p className="w-full md:w-2/3  text-gray-600">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptatum
            alias ipsa tempore distinctio minus, rem iure sed dicta doloribus
            est quod ipsam aliquam laudantium a error. Sequi exercitationem
            laborum quas est rerum ex sint illum vitae, recusandae commodi
            consequuntur ut quasi natus assumenda unde aspernatur! Molestias
            nobis nostrum nam obcaecati?
          </p>
        </div>

        <div>
          <p className="text-xl mb-5 font-medium">COMPANY</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>

        <div>
          <p className="text-xl font-medium mb-5">Get in Touch</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>+91 8401048221</li>
            <li>Jrmanish03@gmail.com</li>
          </ul>
        </div>
      </div>

      <div className="">
        <hr />
        <p className="py-5 text-center text-sm"> Copyright 2025@ Forever.com - All Rights Reserved </p>
      </div>
    </div>
  );
};

export default Footer;

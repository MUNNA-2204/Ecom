import React from "react";
import Title from "../Components/Title";
import { assets } from "../assets/assets";
import NewsletterBox from "../Components/NewsletterBox";

const About = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t ">
        <Title text1={"ABOUT"} text2={"US"} />
      </div>

      <div className="flex my-10 flex-col md:flex-row gap-16">
        <img
          className="w-full md:max-w-[450px]"
          src={assets.about_img}
          alt=""
        />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          <p>
            Welcome to Forever, where fashion meets timeless elegance. We
            believe that style is more than just clothing—it's an expression of
            who you are. At Forever, our mission is to provide high-quality,
            trend-forward apparel that empowers you to feel confident and
            comfortable in every moment. Whether you're dressing up for a
            special occasion or looking for everyday essentials, our collections
            are designed to keep you effortlessly stylish
          </p>
          <p>
            . Founded with a passion for fashion and a commitment to
            sustainability, we carefully curate our pieces with premium
            materials, ethical production, and a focus on lasting wear. Our goal
            is to offer a shopping experience that blends quality,
            affordability, and innovation—so you can build a wardrobe that truly
            lasts forever. Join us on this journey and discover fashion that
            stays with you—today, tomorrow, and always. Stay Stylish. Stay
            Timeless. Stay Forever.
          </p>
          <b className="text-gray-800">Our Mission</b>
          <p>At Forever, our mission is to redefine fashion with timeless designs, premium quality, and sustainability at its core. We aim to inspire confidence through stylish, comfortable, and affordable clothing. By blending innovation with ethical production, we create fashion that doesn’t just follow trends but lasts forever in your wardrobe</p>
        </div>
      </div>
      <div className="text-2xl py-4 ">
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>
      <div className="flex flex-col md:flex-row text-sm mb-20">
        <div className="border px-10 flex md:px-16 sm:py-20 flex-col gap-5">
          <b>Quality Assurance:</b>
          <p className="text-gray-600">At Forever, we prioritize premium craftsmanship, ensuring every piece meets high-quality standards.</p>
        </div>
        <div className="border px-10 flex md:px-16 sm:py-20 flex-col gap-5">
          <b>Convenience:</b>
          <p className="text-gray-600">Enjoy a seamless shopping experience with easy navigation, secure payments, fast shipping, and hassle-free returns.</p>
        </div>
        <div className="border px-10 flex md:px-16 sm:py-20 flex-col gap-5">
          <b>Exceptional Customer Service</b>
          <p className="text-gray-600">We offer 24/7 support, quick responses, easy returns, and a customer-first approach.</p>
        </div>
      </div>
      <NewsletterBox />
    </div>
  );
};

export default About;

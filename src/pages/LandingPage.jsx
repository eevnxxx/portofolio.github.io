import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { TypeAnimation } from "react-type-animation";
import { FaLaptopCode } from "react-icons/fa";
import { MdStyle } from "react-icons/md";
import { TbComponents } from "react-icons/tb";
import { motion, AnimatePresence } from "framer-motion";
import { SiAdobe } from "react-icons/si";

// Import semua gambar
import profile1 from "../assets/profile1.jpg";
import profile2 from "../assets/profile2.jpg";
import profile3 from "../assets/profile3.jpg";

const images = [profile1, profile2, profile3];

const LandingPage = () => {
  const [currentImage, setCurrentImage] = useState(0);

  // Slideshow otomatis
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 9000); // ganti gambar setiap 3 detik

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* HERO SECTION */}
      <section className="min-h-screen flex flex-col md:flex-row items-center justify-between -mt-10 bg-stone-50 px-10 md:px-16 py-12 gap-10 md:gap-0">
        {/* LEFT: Text Section */}
        <motion.div
          className="md:w-1/2 text-center md:text-left md:ml-10 lg:ml-20"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1
            className="text-3xl sm:text-4xl md:text-5xl text-stone-800 mb-4"
            style={{ fontFamily: "satoshi-black" }}
          >
            Hi, I’m Arif Maulana
          </h1>

          <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-stone mb-6">
            Aspiring{" "}
            <span className="ml-2 block sm:inline text-blue-500">
              <TypeAnimation
                sequence={[
                  "Frontend Developer",
                  2000,
                  "Video Editor",
                  2000,
                  "Film Maker",
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-xl sm:text-2xl md:text-3xl font-bold"
              />
            </span>
          </p>

          <p
            className="mt-4 text-lg text-stone-700 italic"
            style={{ fontFamily: "satoshi-medium" }}
          >
            Your vision, my code.
          </p>

          <Link
            to="/projects"
            className="mt-6 inline-block text-blue-500 tracking-wide hover:underline underline-offset-4 decoration-2 transition-all"
            style={{ fontFamily: "satoshi-bold" }}
          >
            View my work →
          </Link>
        </motion.div>
        {/* RIGHT: Image Section (Slideshow) */}
        <motion.div
          className="md:w-1/2 flex justify-center mt-10 md:mt-0 relative w-100 h-100 sm:w-90 sm:h-90 md:w-80 md:h-80 lg:w-200 lg:h-120 md:ml-5" // ukuran lebih kecil dan responsif
        >
          <AnimatePresence>
            <motion.img
              key={currentImage}
              src={images[currentImage]}
              alt="Profile"
              className="w-full h-full object-cover drop-shadow-[10px_10px_0px_black] rounded-lg absolute"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
            />
          </AnimatePresence>
        </motion.div>
      </section>

      {/* ABOUT + HIGHLIGHTS */}
      <section className="bg-white py-16 px-6 md:px-12 lg:px-20 mt-10 mb-10">
        {/* About Me */}
        <motion.div
          className="max-w-4xl mx-auto text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2
            className="text-3xl sm:text-4xl text-stone-800 mb-4"
            style={{ fontFamily: "satoshi-bold" }}
          >
            About Me
          </h2>
          <p
            className="text-zinc-600 max-w-2xl mx-auto text-sm sm:text-base"
            style={{ fontFamily: "satoshi-medium" }}
          >
            I am an active student in the Information Systems Department at
            Pamulang University with various experiences in social media,
            videography, and editing.
          </p>
        </motion.div>

        {/* Highlights */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: <FaLaptopCode size={70} />,
              title: "Clean & Semantic Code",
              desc: "Writing well-structured, semantic HTML and React components for maintainable codebases.",
            },
            {
              icon: <MdStyle size={70} />,
              title: "Modern UI Styling",
              desc: "Crafting visually appealing interfaces using Tailwind CSS and responsive design principles.",
            },
            {
              icon: <SiAdobe size={70} className="text-stone" />, // warna abu-abu
              title: "Video & Photo Editing",
              desc: "Experienced in editing videos and photos using Adobe Creative Suite, including Photoshop, Premiere Pro, and After Effects.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="bg-blue-50 border-2 border-stone-900 p-6 rounded-xl shadow-md text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="text-black mb-4 flex justify-center">
                {item.icon}
              </div>
              <h3
                className="text-base sm:text-lg"
                style={{ fontFamily: "satoshi-bold" }}
              >
                {item.title}
              </h3>
              <p
                className="text-zinc-600 mt-2 text-xs sm:text-sm"
                style={{ fontFamily: "satoshi-medium" }}
              >
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
};

export default LandingPage;

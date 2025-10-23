import React from "react";
import myImg from "../assets/arif.JPG";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section className="min-h-screen flex flex-col -mt-10 md:flex-row items-center justify-center px-8 py-16 bg-white">
      {/* Left: Image */}
      <motion.div
        className="md:w-1/2 flex justify-center mb-10 md:mb-0"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <img
          src={myImg}
          alt="Arif Maulana"
          className="w-94 h-94 object-cover border-7 border-gray-400 rounded-full shadow-lg"
        />
      </motion.div>

      {/* Right: Text */}
      <motion.div
        className="md:w-1/2 text-center mr-10 md:text-left"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <h2
          className="text-3xl md:text-4xl mb-4 text-stone-800"
          style={{ fontFamily: "satoshi-black" }}
        >
          About Me
        </h2>
        <p
          className="text-zinc-600 leading-relaxed mb-6"
          style={{ fontFamily: "satoshi-medium" }}
        >
          Hi! I'm{" "}
          <span className="font-semibold text-stone-800">Arif Maulana</span>, an
          aspiring frontend developer passionate about crafting clean,
          user-friendly, and responsive web applications. Active student
          majoring in Information Systems at Pamulang University with various
          experiences in the fields of social media, videography and editing. I
          am proficient in using Adobe Family, Camera DSLR, and has the ability
          to quickly adapt, be thorough, dexterous and communicative. Committed
          to learn new things and produce good quality work. I have
          determination disciplined and responsible and trying to get the best
          results
        </p>
        <p
          className="text-zinc-600 leading-relaxed mb-6"
          style={{ fontFamily: "satoshi-medium" }}
        >
          I’m continuously learning and exploring new tools and frameworks to
          improve my skills. Beyond coding, I enjoy listening to music and
          gaming — activities that inspire creativity and problem-solving.
        </p>

        {/* Highlights Section */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8"
          initial="hidden"
          whileInView="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.2 } },
          }}
          viewport={{ once: true }}
        >
          {[
            {
              title: "Frontend Dev",
              desc: "Skilled in HTML, CSS, and Bootstrap for building responsive and modern websites.",
            },
            {
              title: "Video & Photo Editing",
              desc: "Skilled in using Adobe Creative Suite, including Photoshop, Premiere Pro, and After Effects, for editing videos and photos.",
            },
            {
              title: "Creative Coding",
              desc: "Blending creativity with technical skills for unique solutions.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="bg-blue-100 p-4 rounded-lg shadow"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.6 }}
            >
              <h3
                className="text-stone-800 text-lg"
                style={{ fontFamily: "satoshi-bold" }}
              >
                {item.title}
              </h3>
              <p
                className="text-sm text-zinc-600 mt-2"
                style={{ fontFamily: "satoshi-medium" }}
              >
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;

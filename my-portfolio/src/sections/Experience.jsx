import React from "react";
import { motion } from "framer-motion";

const experiences = [
  {
    role: "Frontend Developer",
    company: "NIELET",
    duration: "1 Month",
    description:
      "Built highly interactive UIs using React, Tailwind, and Framer Motion for modern web experiences.",
  },
  {
    role: "Frontend Developer",
    company: "FutureTech",
    duration: "1 Month",
    description:
            "Created visually engaging layouts and improved user flow through advanced UI/UX principles.",

  },
  {
    role: "Full Stack Developer",
    company: "",
    duration: "",
    description:
       "Developed scalable backend systems with Node.js and MongoDB, integrated with elegant frontend interfaces.",
  },
];

export default function Experience() {
  return (
    <section className="relative w-full min-h-screen bg-black text-white overflow-hidden flex flex-col items-center justify-center py-20">
      {/* 🌠 Background Stars */}
      <div className="absolute inset-0 z-0">
        {[...Array(120)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-white opacity-70"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* 🚀 Title */}
      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="z-10 text-5xl font-extrabold mb-20 tracking-wide"
      >
        My Experience
      </motion.h2>

      {/* 🌌 Timeline Container */}
      <div className="relative w-[90%] max-w-7xl flex items-center justify-center z-10">
        {/* Timeline Line */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="absolute top-1/2 left-0 h-[4px] bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-600 rounded-full"
        />

        {/* Experience Boxes */}
        <div className="flex justify-between items-center w-full">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                delay: 2 + index * 0.5, // wait until line starts
                duration: 0.8,
                ease: "easeOut",
              }}
              className="relative flex flex-col items-center text-center w-[280px] md:w-[320px]"
            >
              {/* Connector Dot */}
              <motion.div
                className="w-6 h-6 bg-gradient-to-r from-cyan-400 to-blue-600 rounded-full shadow-[0_0_15px_rgba(0,255,255,0.7)]"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  delay: 1.8 + index * 0.5,
                  duration: 0.4,
                  ease: "backOut",
                }}
              />

              {/* Card */}
              <motion.div
                whileHover={{
                  scale: 1.1,
                  y: -10,
                  boxShadow: "0 0 25px rgba(0, 255, 255, 0.3)",
                }}
                className="bg-[#111] border border-gray-800 backdrop-blur-lg rounded-2xl mt-6 p-6 shadow-xl transition"
              >
                <h3 className="text-xl font-semibold text-cyan-400">
                  {exp.role}
                </h3>
                <p className="text-gray-400 text-sm mt-1">{exp.company}</p>
                <p className="text-gray-500 text-xs mb-3">{exp.duration}</p>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {exp.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

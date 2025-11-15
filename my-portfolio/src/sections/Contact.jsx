import React from "react";
import { motion } from "framer-motion";
  import Astra from "../assets/Astra.png";
  import ParticlesBackground from "../components/ParticlesBackground";

const Contact = ({ onSubmit }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      service: formData.get("service"),
      idea: formData.get("idea"),
    };
    if (onSubmit) onSubmit(data);
  };

  return (

    <div className="min-h-screen bg-[#0a0a0f] relative overflow-hidden flex items-center justify-center p-8">
      {/* 🌌 Animated Stars Background */}
      <ParticlesBackground/>
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(50)].map((_, i) => {
          const top = Math.random() * 100;
          const left = Math.random() * 100;
          const delay = Math.random() * 4;
          const duration = Math.random() * 3 + 2;

          return (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                top: `${top}%`,
                left: `${left}%`,
                opacity: Math.random() * 0.7 + 0.3,
              }}
              animate={{
                opacity: [0.3, 1, 0.3],
                y: [0, -10, 0],
              }}
              transition={{
                duration,
                delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          );
        })}
      </div>

      {/* 🚀 Main content */}
      <div className="relative z-10 max-w-7xl w-full flex flex-col md:flex-row items-center gap-12">
        {/* Left side - Astronaut */}
        <div className="flex-1 flex items-center justify-center">
          <motion.img
            src={Astra}
            alt="Astronaut playing guitar"
            className="w-full max-w-lg"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{
              opacity: 1,
              y: [0, -20, 0],
              rotate: [0, 1, -1, 0],
              scale: 1,
            }}
            transition={{
              opacity: { duration: 1 },
              y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 6, repeat: Infinity, ease: "easeInOut" },
            }}
            whileHover={{
              scale: 1.05,
              filter: "drop-shadow(0px 0px 12px rgba(255,255,255,0.5))",
            }}
          />
        </div>

        {/* Right side - Form */}
        <div className="flex-1 max-w-xl">
          <motion.div
            className="bg-[#1a1a1f] rounded-2xl p-8 shadow-2xl"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h1 className="text-4xl font-bold text-white mb-8">
              Let's Work Together
            </h1>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Your Name */}
              <div>
                <label className="block text-white text-sm mb-2">
                  Your Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  className="w-full bg-[#2a2a2f] text-white rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>

              {/* Your Email */}
              <div>
                <label className="block text-white text-sm mb-2">
                  Your Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  required
                  className="w-full bg-[#2a2a2f] text-white rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>

              {/* Service Needed */}
              <div>
                <label className="block text-white text-sm mb-2">
                  Service Needed <span className="text-red-500">*</span>
                </label>
                <select
                  name="service"
                  required
                  className="w-full bg-[#2a2a2f] text-gray-400 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 transition appearance-none cursor-pointer"
                >
                  <option value="">Something in mind?</option>
                  <option value="web-design">Web Design</option>
                  <option value="development">Development</option>
                  <option value="consulting">Consulting</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Explain Your Idea */}
              <div>
                <label className="block text-white text-sm mb-2">
                  Explain Your Idea <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="idea"
                  placeholder="Explain your idea..."
                  required
                  rows={5}
                  className="w-full bg-[#2a2a2f] text-white placeholder-gray-500 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
                />
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg px-6 py-3 transition duration-200"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

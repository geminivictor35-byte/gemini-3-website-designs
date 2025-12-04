"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  return (
    <section className="relative pt-32 pb-32 px-6 flex flex-col items-center text-center overflow-hidden min-h-[90vh] justify-center">

      {/* Dynamic Background */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute inset-0 bg-white/40 backdrop-blur-[1px]" />

        {/* Animated Blobs with Parallax */}
        <motion.div
            style={{ y: y1, x: -50 }}
            className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] bg-purple-300/30 rounded-full blur-[120px] mix-blend-multiply animate-blob"
        />
        <motion.div
            style={{ y: y2, x: 50 }}
            className="absolute top-[10%] right-[20%] w-[400px] h-[400px] bg-pink-300/30 rounded-full blur-[120px] mix-blend-multiply animate-blob animation-delay-2000"
        />
        <motion.div
             animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
             transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
             className="absolute top-[30%] left-[40%] w-[600px] h-[600px] bg-blue-200/20 rounded-full blur-[100px] mix-blend-multiply"
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-8xl font-bold tracking-tighter text-gray-900 mb-8 leading-[1.05]"
          >
            AI Reimagined, <br className="hidden md:block" />
            <span className="bg-clip-text text-transparent bg-gradient-to-br from-gray-900 via-gray-800 to-gray-600">
              Possibilities Amplified
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="text-lg md:text-xl text-gray-600 max-w-xl mx-auto mb-12 leading-relaxed"
          >
            Crafting intelligent solutions that turn your wildest tech dreams into reality.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          >
            <button className="group relative px-10 py-4 bg-black text-white rounded-full font-medium overflow-hidden transition-all hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20 active:scale-95">
                {/* Shiny Shimmer Effect */}
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />

                <span className="relative flex items-center gap-3 text-lg">
                    Get started
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
            </button>
          </motion.div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-12 sm:py-16 bg-white overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left side — both images fully visible with gentle staggered motion */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-3 sm:gap-4 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24, rotate: -3 }}
              whileInView={{ opacity: 1, y: 0, rotate: -2 }}
              whileHover={{ rotate: 0, y: -6, scale: 1.02 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="rounded-xl overflow-hidden shadow-md aspect-[3/4] bg-gray-100"
            >
              <Image
                src="/images/homepage/skills_1.png"
                alt="Professional working at night"
                width={350}
                height={467}
                className="object-cover w-full h-full"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: -24, rotate: 2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 2 }}
              whileHover={{ rotate: 0, y: -6, scale: 1.02 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="rounded-xl overflow-hidden shadow-md aspect-[3/4] bg-gray-100 mt-6 sm:mt-8"
            >
              <Image
                src="/images/homepage/skills_2.png"
                alt="Professional in tech environment"
                width={350}
                height={467}
                className="object-cover w-full h-full"
              />
            </motion.div>
          </div>

          {/* Center content */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-4 text-center px-2 sm:px-4"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d] mb-4 leading-snug">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </motion.div>

          {/* Right side — both images fully visible with gentle staggered motion */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-3 sm:gap-4 items-center">
            <motion.div
              initial={{ opacity: 0, y: -24, rotate: -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: -2 }}
              whileHover={{ rotate: 0, y: -6, scale: 1.02 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="rounded-xl overflow-hidden shadow-md aspect-[3/4] bg-gray-100 mb-6 sm:mb-8"
            >
              <Image
                src="/images/homepage/skills_3.png"
                alt="Professional at workstation"
                width={350}
                height={467}
                className="object-cover w-full h-full"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24, rotate: 3 }}
              whileInView={{ opacity: 1, y: 0, rotate: 2 }}
              whileHover={{ rotate: 0, y: -6, scale: 1.02 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="rounded-xl overflow-hidden shadow-md aspect-[3/4] bg-gray-100"
            >
              <Image
                src="/images/homepage/skills_4.png"
                alt="Business professional looking at digital interface"
                width={350}
                height={467}
                className="object-cover w-full h-full"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

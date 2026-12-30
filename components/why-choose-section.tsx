"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const valueCards = [
  {
    title: "Skill Library",
    icon: "/images/homepage/books.gif",
    description:
      "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
    initialRotate: -10,
    settledRotate: -3,
  },
  {
    title: "Secure Testing",
    icon: "/images/homepage/guard.gif",
    description:
      "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition, security numbers, which are then periodically validated throughout the test.",
    initialRotate: 0,
    settledRotate: 0,
  },
  {
    title: "Flexible Pricing",
    icon: "/images/homepage/dollar.gif",
    description:
      "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
    initialRotate: 10,
    settledRotate: 3,
  },
];

export default function WhyChooseSection() {
  return (
    <section className="py-16 text-white relative overflow-hidden bg-[#042578]">
      {/* Background banners */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          className="w-full h-full object-cover opacity-90"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[#042578]/40" />
        <div className="absolute inset-x-0 bottom-0 h-[55%] flex justify-center items-end opacity-40">
          <img
            src="/images/homepage/home_globe.gif"
            alt=""
            className="w-full max-w-2xl object-contain"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-2">
          Why Choose{" "}
          <span className="whitespace-nowrap">
            <span className="text-white">
              Skill<span className="text-[#f73e5d]">Kwiz</span>
            </span>{" "}
            ?
          </span>
        </h2>
        <p className="text-center max-w-3xl mx-auto mb-12 text-sm sm:text-base text-white/90">
          Discover our unique value propositions designed to enhance your
          recruitment strategy.
          <br className="hidden sm:inline" /> Experience the difference
          SkillKwiz can make in your organization.
        </p>

        {/* Stacked on mobile, smoothly fanned & fully readable on tablet/desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch mb-16">
          {valueCards.map((card, index) => (
            <motion.article
              key={card.title}
              initial={{
                opacity: 0,
                y: 28,
                rotate: 0,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                rotate: card.settledRotate,
              }}
              whileHover={{
                rotate: 0,
                y: -8,
                scale: 1.03,
              }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.55,
                delay: index * 0.12,
                ease: "easeOut",
              }}
              tabIndex={0}
              className="bg-white rounded-xl p-6 text-black shadow-xl flex flex-col items-center text-center h-full transition-shadow hover:shadow-2xl focus:outline-none focus-visible:ring-4 focus-visible:ring-[#f6c648] max-md:!transform-none"
            >
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                  <img
                    src={card.icon}
                    alt=""
                    className="w-14 h-14 object-cover"
                    aria-hidden="true"
                  />
                </div>
              </div>
              <h3 className="text-[#00418d] text-xl font-bold mb-3">
                {card.title}
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                {card.description}
              </p>
            </motion.article>
          ))}
        </div>

        <div className="text-center relative z-20">
          <h3 className="text-2xl font-bold mb-4">
            Join the Talent Revolution
          </h3>
          <p className="max-w-2xl mx-auto mb-8 text-sm sm:text-base text-white/90">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-3 rounded-md font-medium hover:bg-opacity-90 transition-all shadow-md"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}

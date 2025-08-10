"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import heroBackground from "../../../public/assets/images/hero-background.png";
import Link from "next/link";
const HeroSection: React.FC = () => {
  return (
    <main className="w-full h-screen relative z-0  ">
      <div className=" absolute z-[-10] w-full h-full overflow-hidden">
        <Image
          src={heroBackground}
          alt="Tuan Muda Cafe"
          fill
          placeholder="blur"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="w-full h-full px-40 flex flex-col items-start justify-center gap-20 text-white">
        <div className="flex flex-col items-start font-beskervville  text-[80px] uppercase font-light">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, amount: 1 }}
          >
            Elegance Retreat
          </motion.h1>
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true, amount: 1 }}
            className="italic text-accent ml-[85px] -mt-[20px]"
          >
            Restaurant
          </motion.h1>
        </div>
        <motion.p
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true, amount: 1 }}
          className="font-prompt-regular text-[#C8C8C8] text-left text-[18px] max-w-[705px]"
        >
          Welcome to our restaurant, where culinary artistry meets exceptional
          dining experiences. At, we strive to create a gastronomic haven that
          tantalizes your taste buds and leaves you with
        </motion.p>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true, amount: 1 }}
        >
          <Link
            href={"#"}
            className="uppercase text-black text-[18px] bg-accent py-4 px-7 font-prompt-regular hover:-translate-y-1 duration-300"
          >
            reservations
          </Link>
        </motion.div>
      </div>
    </main>
  );
};

export default HeroSection;

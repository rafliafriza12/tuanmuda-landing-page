"use client";
import Image from "next/image";
import Link from "next/link";
import aboutImage from "../../../public/assets/images/topfood.png";
import { motion } from "framer-motion";
const AboutSection: React.FC = () => {
  return (
    <>
      <main className=" w-full min-h-screen flex items-center justify-between pl-52 py-40">
        <div className="w-[40%] flex flex-col items-start text-white gap-14">
          <motion.h1
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 1 }}
            className="font-beskervville text-[60px] leading-[75px]"
          >
            Exquisite Dining Experience Fit for{" "}
            <motion.span
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, amount: 1 }}
              className="text-accent"
            >
              Royalty
            </motion.span>
          </motion.h1>
          <motion.p
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 1 }}
            className="font-prompt-regular text-[#C8C8C8]"
          >
            Welcome to our restaurant, where culinary artistry meets exceptional
            dining experiences. At, we strive to create a gastronomic haven that
            tantalizes your taste buds and leaves you with unforgettable
            memories.
          </motion.p>
          <motion.p
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 1 }}
            className="font-prompt-regular text-[#C8C8C8] "
          >
            Welcome to our restaurant, where culinary artistry meets exceptional
            dining experiences. At, we strive to create a gastronomic haven
            that.
          </motion.p>
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 1 }}
          >
            <Link
              href={"#"}
              className=" text-white text-[18px] bg-transparent py-4 px-7 font-prompt-regular hover:-translate-y-1 duration-300 border-accent border-t-[1px] border-b-[1px]"
            >
              Discover The Kitchen
            </Link>
          </motion.div>
        </div>
        <div className="w-[827px] h-[780px] overflow-hidden relative">
          <Image
            src={aboutImage}
            alt="Kafe"
            fill
            placeholder="blur"
            className="w-full h-full object-cover"
          />
        </div>
      </main>
      <main className=" w-full h-[765px] flex items-center justify-start gap-[10%] bg-secondary">
        <div className="w-[760px] h-full overflow-hidden relative">
          <Image
            src={aboutImage}
            alt="Kafe"
            fill
            placeholder="blur"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="w-[40%] flex flex-col items-start  gap-10">
          <motion.h1
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 1 }}
            className="font-beskervville text-[60px]  text-accent"
          >
            Opening Hours
          </motion.h1>
          <motion.p
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 1 }}
            className="font-prompt-regular text-[#C8C8C8]"
          >
            Welcome to our restaurant, where culinary artistry meets exceptional
            dining experiences. At, we strive to create a gastronomic haven
            that.
          </motion.p>
          <div className="flex flex-col items-start gap-3 text-white">
            <motion.h1
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, amount: 1 }}
              className="font-prompt-regular text-[20px] "
            >
              SUNDAY - THURSDAY: 11:30AM - 11PM
            </motion.h1>
            <motion.h1
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, amount: 1 }}
              className="font-prompt-regular text-[20px] "
            >
              FRIDAY & SATURDAY: 11:30AM - 12AM
            </motion.h1>
          </div>
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 1 }}
          >
            <Link
              href={"#"}
              className="mt-10 text-white text-[18px] bg-transparent py-4 px-7 font-prompt-regular hover:-translate-y-1 duration-300 border-accent border-t-[1px] border-b-[1px]"
            >
              Reservations
            </Link>
          </motion.div>
        </div>
      </main>
    </>
  );
};

export default AboutSection;

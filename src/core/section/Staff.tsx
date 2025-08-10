"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import backgroundStaff from "../../../public/assets/images/staff-bg.png";
import { IStaff } from "@/types/staff.types";
import { staffs } from "@/data/staff";
const StaffSection: React.FC = () => {
  return (
    <>
      <main className="w-full h-[460px] flex flex-col justify-center items-center relative z-0 font-beskervville">
        <div className="absolute z-[-3] w-full h-full overflow-hidden">
          <Image
            src={backgroundStaff}
            alt="Kafe"
            fill
            placeholder="blur"
            className="w-full h-full object-cover"
          />
        </div>
        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 1 }}
          className="italic text-lg text-white"
        >
          Home / Staff
        </motion.h1>
        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 1 }}
          className="text-[60px]  text-accent"
        >
          Our Staff
        </motion.h1>
      </main>
      <main className="w-full min-h-screen py-32 px-40 grid grid-cols-3 gap-32">
        {staffs.map((staff: IStaff, i: number) => {
          return (
            <motion.div
              key={i}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, amount: 1 }}
              className=" w-full h-[550px] relative z-0 flex justify-center items-end"
            >
              <div className="absolute inset-0 z-[-2] w-full h-[500px] overflow-hidden ">
                <Image
                  src={staff.imageUrl}
                  alt={staff.fullName}
                  fill
                  className=" w-full h-full object-cover"
                />
              </div>
              <div className=" w-[80%] flex items-center flex-col bg-primary border-b-[1px] border-accent/70 font-prompt-regular py-8 gap-2">
                <h1 className="text-accent text-xl uppercase">
                  {staff.fullName}
                </h1>
                <h1 className="text-base text-white">{staff.jobPosition}</h1>
              </div>
            </motion.div>
          );
        })}
      </main>
    </>
  );
};

export default StaffSection;

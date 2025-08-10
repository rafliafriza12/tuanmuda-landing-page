"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import reservationBackground from "../../../public/assets/images/reservation-bg.png";

const ReservationSection: React.FC = () => {
  return (
    <main className="w-full h-[720px] overflow-hidden flex items-center justify-end relative z-0">
      <div className="absolute z-[-1] w-full h-full bg-gradient-to-l from-secondary via-secondary/80 to-transparent"></div>
      <div className="w-full h-full absolute z-[-2]">
        <Image
          src={reservationBackground}
          alt="Reservation"
          fill
          placeholder="blur"
          className=" w-full h-full object-cover"
        />
      </div>
      <div className=" w-[50%] h-full flex flex-col gap-10 items-start justify-center ">
        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 1 }}
          className=" font-beskervville italic text-lg text-accent"
        >
          Reservations
        </motion.h1>
        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 1 }}
          className=" font-beskervville -mt-10 text-[60px] text-accent"
        >
          Reservations
        </motion.h1>

        <form
          action=""
          className="flex flex-col items-start w-[80%] gap-10 text-white font-prompt-regular text-lg"
        >
          <motion.input
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 1 }}
            type="text"
            required
            placeholder="Input your name"
            className=" h-[50px] w-full px-5 border-[1px] border-[#4F4836] focus:outline-none focus:border-accent placeholder:text-[#C8C8C8] "
          />
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 1 }}
            className=" w-full h-[50px] flex items-center justify-between -mt-3"
          >
            <div className="flex w-[48.5%] h-full relative z-0">
              <input
                type="time"
                id="time"
                className=" leading-none block flex-1 w-full text-sm border-[#4F4836] border-[1px] px-5 focus:outline-none focus:border-accent [&:not(:placeholder-shown)]:[&::-webkit-calendar-picker-indicator]:opacity-[0] [&:not(:placeholder-shown)]:[&::-webkit-calendar-picker-indicator]:w-7 [&:not(:placeholder-shown)]:[&::-webkit-calendar-picker-indicator]:h-7 [&:not(:placeholder-shown)]:[&::-webkit-calendar-picker-indicator]:absolute [&:not(:placeholder-shown)]:[&::-webkit-calendar-picker-indicator]:z-[2] [&:not(:placeholder-shown)]:[&::-webkit-calendar-picker-indicator]:right-5 [&:not(:placeholder-shown)]:[&::-webkit-calendar-picker-indicator]:cursor-pointer"
                required
              />
              <svg
                className="absolute z-[-1] top-1/2 -translate-y-1/2 right-6"
                width="25"
                height="26"
                viewBox="0 0 25 26"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <mask
                  id="mask0_528_222"
                  style={{ maskType: "luminance" }}
                  maskUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width="25"
                  height="25"
                >
                  <path
                    d="M24.8301 0.451904H0.830078V24.4519H24.8301V0.451904Z"
                    fill="white"
                  />
                </mask>
                <g mask="url(#mask0_528_222)">
                  <path
                    d="M12.8301 24.452C6.21589 24.452 0.830078 19.0661 0.830078 12.452C0.830078 5.83772 6.21589 0.451904 12.8301 0.451904C19.4443 0.451904 24.8301 5.83772 24.8301 12.452C24.8301 19.0661 19.4443 24.452 12.8301 24.452ZM12.8301 1.59469C6.84431 1.59469 1.97287 6.46613 1.97287 12.452C1.97287 18.4377 6.84431 23.3092 12.8301 23.3092C18.8159 23.3092 23.6873 18.4377 23.6873 12.452C23.6873 6.46613 18.8159 1.59469 12.8301 1.59469Z"
                    fill="#FFD28D"
                  />
                  <path
                    d="M12.2588 4.4519H13.4018V10.7376H12.2588V4.4519Z"
                    fill="#FFD28D"
                  />
                  <path
                    d="M12.2588 14.1667H13.4018V17.0238H12.2588V14.1667Z"
                    fill="#FFD28D"
                  />
                  <path
                    d="M12.8302 14.7383C11.5732 14.7383 10.5444 13.7095 10.5444 12.4525C10.5444 11.1954 11.5732 10.1667 12.8302 10.1667C14.0873 10.1667 15.116 11.1954 15.116 12.4525C15.116 13.7095 14.0873 14.7383 12.8302 14.7383ZM12.8302 11.3097C12.2016 11.3097 11.6875 11.8239 11.6875 12.4525C11.6875 13.0811 12.2016 13.5953 12.8302 13.5953C13.4589 13.5953 13.973 13.0811 13.973 12.4525C13.973 11.8239 13.4589 11.3097 12.8302 11.3097Z"
                    fill="#FFD28D"
                  />
                </g>
              </svg>
            </div>
            <div className="flex w-[48.5%] h-full relative z-0">
              <input
                type="date"
                id="date"
                className=" leading-none block flex-1 w-full text-sm border-[#4F4836] border-[1px] px-5 focus:outline-none focus:border-accent [&:not(:placeholder-shown)]:[&::-webkit-calendar-picker-indicator]:opacity-[0] [&:not(:placeholder-shown)]:[&::-webkit-calendar-picker-indicator]:w-7 [&:not(:placeholder-shown)]:[&::-webkit-calendar-picker-indicator]:h-7 [&:not(:placeholder-shown)]:[&::-webkit-calendar-picker-indicator]:absolute [&:not(:placeholder-shown)]:[&::-webkit-calendar-picker-indicator]:z-[2] [&:not(:placeholder-shown)]:[&::-webkit-calendar-picker-indicator]:right-5 [&:not(:placeholder-shown)]:[&::-webkit-calendar-picker-indicator]:cursor-pointer"
                required
              />
              <svg
                className="absolute z-[-1] top-1/2 -translate-y-1/2 right-6"
                width="25"
                height="26"
                viewBox="0 0 25 26"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <mask
                  id="mask0_528_235"
                  style={{ maskType: "luminance" }}
                  maskUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width="25"
                  height="25"
                >
                  <path
                    d="M0.995117 0.590576H24.9951V24.5905H0.995117V0.590576Z"
                    fill="white"
                  />
                </mask>
                <g mask="url(#mask0_528_235)">
                  <path
                    d="M12.0732 19.0593H13.917M17.6152 19.0593H19.4589M6.54198 19.0593H8.38571M12.0732 13.528H13.917M17.6152 13.528H19.4589M6.54198 13.528H8.38571M1.93262 8.90306H24.0683M18.537 6.13744V1.52808M7.46387 6.13744V1.52808M5.63077 23.653H20.3701C22.4125 23.653 24.0683 21.9973 24.0683 19.9548V7.07001C24.0683 5.02758 22.4125 3.37181 20.3701 3.37181H5.63077C3.58834 3.37181 1.93262 5.02758 1.93262 7.07001V19.9548C1.93262 21.9973 3.58834 23.653 5.63077 23.653Z"
                    stroke="#FFD28D"
                    stroke-miterlimit="10"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </g>
              </svg>
            </div>
          </motion.div>
          <motion.button
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 1 }}
            type="submit"
            className="mt-3 text-white text-[18px] bg-transparent py-4 px-7 font-prompt-regular hover:-translate-y-1 duration-300 border-accent border-t-[1px] border-b-[1px] "
          >
            Send Reservation
          </motion.button>
        </form>
      </div>
    </main>
  );
};

export default ReservationSection;

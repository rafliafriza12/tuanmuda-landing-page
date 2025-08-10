"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { ICustomCSSProperties } from "@/types/customCSSProperties";
import Image from "next/image";
import { IMenu } from "@/types/menu.types";
import { menus } from "@/data/menu";
import { formatToIDR } from "@/hooks/formatIDR";
import { motion } from "framer-motion";
const MenuSection: React.FC = () => {
  const swiperMenuStyle: ICustomCSSProperties = {
    "--swiper-pagination-color": "#ffd28d",
    "--swiper-pagination-bullet-inactive-color": "#05161a",
    "--swiper-pagination-bullet-inactive-opacity": "1",
    "--swiper-pagination-bullet-horizontal-gap": "6px",
    "--swiper-navigation-size": "45px",
    "--swiper-navigation-color": "#ffd28d",
    "--swiper-navigation-sides-offset": "17%",
  };

  return (
    <>
      <main className=" w-full min-h-screen flex flex-col items-center py-40">
        <div className="w-full flex flex-col items-center gap-10 font-beskervville text-accent">
          <motion.h1
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 1 }}
            className="italic text-lg"
          >
            Food Items
          </motion.h1>
          <motion.h1
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 1 }}
            className="text-[60px] -mt-10"
          >
            Food Showcase
          </motion.h1>
          <div className=" w-[140%] ">
            <Swiper
              style={swiperMenuStyle}
              navigation
              className="w-full flex justify-center !h-auto"
              spaceBetween={0}
              slidesPerView={5}
              loop={true}
              pagination={{ clickable: true }}
              onSwiper={(swiper) => console.log(swiper)}
              modules={[Navigation, Pagination]}
              slidesPerGroup={1}
            >
              {menus.map((menu: IMenu, i: number) => {
                return (
                  <SwiperSlide
                    key={i}
                    className={`mb-20 px-2 sm:px-6 lg:px-7 !h-auto`}
                  >
                    <div
                      className={`w-full h-[600px] border-[1px] border-accent overflow-hidden relative`}
                    >
                      <Image
                        src={menu.imgUrl}
                        alt={menu.title}
                        fill
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        </div>
      </main>
      <main className=" w-full min-h-screen flex flex-col items-center gap-10 py-20 px-40">
        <div className="w-full flex flex-col items-center  font-beskervville text-accent">
          <motion.h1
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 1 }}
            className="italic text-lg"
          >
            Special Selection
          </motion.h1>
          <motion.h1
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 1 }}
            className="text-[60px] "
          >
            Food Menu
          </motion.h1>
        </div>
        <div className=" w-full grid grid-cols-2 gap-20">
          {menus.map((menu: IMenu, i: number) => {
            return (
              <motion.div
                key={i}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true, amount: 1 }}
                className=" w-full flex justify-between px-12"
              >
                <div className="w-[50%] flex flex-col gap-2 font-prompt-regular">
                  <h1 className="  text-lg text-accent">{menu.title}</h1>
                  <div className="w-full border-t-[1px] border-accent -mt-2"></div>
                  <p className="text-base text-white">{menu.description}</p>
                </div>
                <div className=" flex flex-col justify-between pb-3 font-prompt-regular">
                  <h1 className="  text-lg text-accent">
                    {formatToIDR(menu.price)}
                  </h1>
                  <div className="w-full border-t-[1px] border-white border-dashed -mt-2"></div>
                </div>
              </motion.div>
            );
          })}
        </div>
        <motion.button
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 1 }}
          className="mt-10 text-white text-[18px] bg-transparent py-4 px-7 font-prompt-regular hover:-translate-y-1 duration-300 border-accent border-t-[1px] border-b-[1px]"
        >
          View More
        </motion.button>
      </main>
    </>
  );
};

export default MenuSection;

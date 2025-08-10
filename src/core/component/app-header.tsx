"use client";

import { navigationMenuConfig } from "@/config/app.config";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function AppHeader() {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50  py-6 px-40 border-b transition-all duration-200 ${
        isScrolled
          ? "border-b-accent/80 shadow-md backdrop-blur-sm "
          : "border-b-transparent "
      }`}
    >
      <div className="flex items-center justify-between  ">
        <div className="flex items-center gap-4">
          {/* Company Logo */}
          <Link
            href="/"
            className="w-[40px] h-[40px] overflow-hidden rounded-full relative"
          >
            <Image
              src="/assets/images/staff.png"
              alt="Logo"
              fill
              className="w-full h-full  object-cover"
            />
          </Link>
        </div>

        <div className=" flex items-center gap-10 text-[#ffffff]">
          {navigationMenuConfig.items.en.map(
            (item: { title: string; href: string }, index: number) => {
              return (
                <Link
                  key={index}
                  href={item.href}
                  className="font-prompt-medium uppercase text-base hover:text-[#FFD28D] hover:underline duration-300"
                >
                  {item.title}
                </Link>
              );
            }
          )}
        </div>

        <div className="flex items-center gap-4">
          <div className="w-[40px] h-[40px] rounded-full bg-white"></div>
        </div>
      </div>
    </nav>
  );
}

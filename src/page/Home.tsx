import NavLayout from "@/core/layout/navlayout";
import HeroSection from "@/core/section/Hero";
import MarqueeText from "@/core/component/marquee-text";
import AboutSection from "@/core/section/About";
import MenuSection from "@/core/section/Menu";
import StaffSection from "@/core/section/Staff";
import ReservationSection from "@/core/section/Reservation";

const HomePage: React.FC = () => {
  return (
    <NavLayout>
      <HeroSection />
      <MarqueeText />
      <AboutSection />
      <MenuSection />
      <StaffSection />
      <ReservationSection />
    </NavLayout>
  );
};

export default HomePage;

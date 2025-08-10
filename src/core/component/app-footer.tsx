import Link from "next/link";
import footerImage from "../../../public/assets/images/footer.png";
import Image from "next/image";

const AppFooter: React.FC = () => {
  return (
    <footer className="py-20 relative z-0 w-full flex flex-col items-center justify-center gap-20 px-40 text-white">
      <div className="w-[381px] h-[471px] absolute z-[-1] bottom-0 right-0">
        <Image
          src={footerImage}
          alt="Your Cafee"
          fill
          placeholder="blur"
          className=" w-full h-full object-cover"
        />
      </div>
      <h1 className=" font-beskervville italic text-xl">Your Cafe Name</h1>
      <div className="w-full px-16 py-20 border-t-[1px] border-b-[1px] border-accent flex flex-col items-start gap-20">
        <h1 className="font-prompt-regular text-4xl">your.email@gmail.com</h1>
        <div className=" w-full grid grid-cols-4 gap-10 font-prompt-regular uppercase text-base">
          <div className="w-full flex flex-col items-start gap-3">
            <h1>62-800-915-6271</h1>
            <h1>62-800-915-6271</h1>
          </div>
          <div className="w-full flex flex-col items-start gap-3">
            <h1>2726 Av. Banda Aceh,</h1>
            <h1>QC H2K 4J6, Aceh</h1>
          </div>
          <div className="w-full flex flex-col items-start gap-3">
            <h1>SUNDAY - THURSDAY: 11:30AM - 11PM</h1>
            <h1>FRIDAY & SATURDAY: 11:30AM - 12AM</h1>
          </div>
          <Link
            href={"#"}
            className="w-full h-full flex items-center justify-center bg-white"
          >
            <h1 className="text-lg text-black">Reservations</h1>
          </Link>
        </div>
      </div>
      <h1 className=" font-prompt-regular uppercase text-base">
        Copyright Your Cafe 2025. All Right Reserved
      </h1>
    </footer>
  );
};

export default AppFooter;

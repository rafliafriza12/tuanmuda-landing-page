import Marquee from "react-fast-marquee";

const MarqueeText: React.FC = () => {
  return (
    <div className=" w-full overflow-hidden">
      <Marquee direction="left" className="w-full py-2 bg-secondary">
        <h1 className="font-beskervville text-[60px] uppercase text-white pl-5">
          Embark <span className=" text-accent">on a gastronomic</span>{" "}
          adventure, <span className=" text-accent">guided by</span> our
          exquisite
        </h1>
      </Marquee>
    </div>
  );
};

export default MarqueeText;

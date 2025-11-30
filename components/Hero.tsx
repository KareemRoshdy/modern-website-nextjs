import Image from "next/image";
import Link from "next/link";

const heroVideo = "/assets/hero-video.mp4";
const title_icon = "/assets/title_icon.svg";

const Hero = () => {
  return (
    <section className="h-screen w-full relative overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
        style={{ objectPosition: "center", transform: "translateZ(0)" }}
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      <div className="section-gap text-white h-full w-full flex flex-col justify-center relative z-10">
        <h2 className="relative text-5xl md:text-7xl xl:text-9xl font-semibold w-full lg:max-w-2xl pb-3">
          Future by Design
          <span className="absolute top-0 right-0 w-10 h-10">
            <Image src={title_icon} alt="icon" fill className="w-full h-full" />
          </span>
        </h2>

        <p className="text-xl md:text-2xl max-w-2xl font-normal">
          Creative studio at the intersection of art, design and technology.
        </p>

        <Link
          href={"#"}
          className="absolute right-20 bottom-16 w-[67px] h-[67px] rounded-full border border-white z-30 cursor-pointer flex items-center justify-center group hover:scale-110 transition-transform duration-300 "
        >
          <span className="absolute inset-0 rounded-full border border-white opacity-50 animate-pulseRing" />

          <span className="relative flex items-end justify-between w-[22px] h-[22px] z-10  ">
            <span className="w-1 bg-white animate-eq1" />
            <span className="w-1 bg-white animate-eq2" />
            <span className="w-1 bg-white animate-eq3" />
            <span className="w-1 bg-white animate-eq4" />
          </span>
        </Link>
      </div>
    </section>
  );
};

export default Hero;

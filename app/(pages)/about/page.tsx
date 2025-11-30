import { Brand, Counts, Team, Testimonial, WhatWeDo } from "@/components";
import Image from "next/image";
import Link from "next/link";

const title_icon = "/assets/title_icon.svg";
const aboutLogo = "/assets/novo-about-logo.png";

const AboutPage = () => {
  return (
    <>
      <section className="section-banner section-gap py-0! h-[500px] bg-[#121212] flex flex-col justify-end items-start text-white w-full">
        <h2 className="text-5xl lg:text-7xl font-semibold w-full lg:max-w-2xl relative pb-3">
          About Us
          <span className="absolute hidden sm:flex top-0 right-35 w-10 h-10">
            <Image src={title_icon} alt="icon" className="w-full h-full" fill />
          </span>
        </h2>

        <p className="border-b-2 w-full pb-10 border-gray-300">
          Creative studio at the intersection of art, designed technology.
        </p>

        <ul className="flex gap-8 py-5">
          <li>
            <Link href={"/"} className="font-normal text-white text-lg">
              Home
            </Link>
          </li>
          <li>
            <Link href={"/about"} className="font-normal text-white text-lg">
              About Us
            </Link>
          </li>
        </ul>
      </section>

      <section className="about section-gap flex items-start justify-between lg:flex-row flex-col gap-10">
        <div className="about-content w-full lg:w-[60%]">
          <span className="text-black bg-primary px-2 py-3 font-semibold text-md sm:text-xl rounded-sm">
            Welcome to KareemRoshdy
          </span>

          <h2 className="text-3xl sm:text-6xl font-semibold sm:max-w-3xl my-6 leading-tight text-white">
            A Design Agency Delivering Success by Winning Hearts
          </h2>

          <ul className="flex xl:flex-nowrap flex-wrap gap-5 lg:gap-2">
            <li className="w-full">
              <p className="text-md sm:text-xl mt-2 text-gray-300">
                From the moment our compony was founded we have helped our
                clients find <b>exceptional solutions for their businesses</b>{" "}
                memorable brands and digital products. Our expertise grows with
                each year, and our accumulated experience.
              </p>
            </li>
          </ul>
        </div>

        <div className="w-full lg:w-[40%] flex justify-center items-center">
          <div className="flex items-center justify-center w-[250px] h-[250px] relative">
            <Image
              src={aboutLogo}
              alt="aboutLogo"
              fill
              className="invert brightness-0"
            />
          </div>
        </div>
      </section>

      <Counts />

      <section className="w-full section-gap">
        <div className="banner bg-cover object-bottom bg-center h-[800px] relative">
          <div className="absolute top-0 left-0 h-full w-full flex justify-center items-center z-10">
            <div className="flex items-center justify-center w-[250px] h-[250px] relative border border-white rounded-full">
              <svg
                viewBox="0 0 300 300"
                className="absolute w-full h-full animate-[spin_20s_linear_infinite]"
              >
                <defs>
                  <path
                    id="circlePath"
                    d="M150,150 m-120,0 a120,120 0 1,1 240,0 a120,120 0 1,1 -240,0"
                  ></path>
                </defs>
                <text
                  fill="#fff"
                  font-size="16"
                  font-weight="600"
                  letter-spacing="0"
                  textLength="1000"
                >
                  <textPath href="#circlePath" startOffset="0">
                    PLAY VIDEO - PLAY VIDEO - PLAY VIDEO -
                  </textPath>
                </text>
              </svg>
              <div className="border border-white rounded-[50%]">
                <div className="rounded-full p-6 flex items-center justify-center">
                  <svg
                    aria-hidden="true"
                    role="img"
                    className="iconify iconify--ri text-white"
                    width="70"
                    height="70"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="currentColor"
                      d="M19.376 12.416L8.777 19.482A.5.5 0 0 1 8 19.066V4.934a.5.5 0 0 1 .777-.416l10.599 7.066a.5.5 0 0 1 0 .832"
                    ></path>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        <ul className="flex flex-col gap-5 mt-20 relative">
          <li className="w-full flex flex-col items-start justify-between lg:flex-row">
            <span className="w-full lg:w-3xl font-semibold text-2xl text-white">
              Our Mission
            </span>
            <p className="w-full lg:w-[90%] xl:w-[80%] text-md sm:text-xl mt-2 text-gray-300">
              From the moment our company was founded, we have helped our
              clients find exceptional solutions for their businesses , creating
              memorable brands and digital products. Our expertise grows with
              each year, and our accumulated experience.
            </p>
          </li>

          <li className="w-full flex flex-col items-start justify-between lg:flex-row">
            <span className="w-full lg:w-3xl font-semibold text-2xl text-white">
              Our Goal
            </span>
            <p className="w-full lg:w-[90%] xl:w-[80%] text-md sm:text-xl my-2 text-gray-300">
              Our goal is to deliver amazing experiences that make people talk,
              and build strategic value for brands, tech, entertainment, arts &
              culture.
            </p>
          </li>
        </ul>
      </section>

      <WhatWeDo />

      <Team />

      <Testimonial />

      <Brand />
    </>
  );
};

export default AboutPage;

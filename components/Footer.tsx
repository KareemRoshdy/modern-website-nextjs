import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";

const gallery1 = "/assets/post1.jpg";
const gallery2 = "/assets/post2.jpg";
const gallery3 = "/assets/post3.jpg";
const gallery4 = "/assets/post4.jpg";
const gallery5 = "/assets/post5.jpg";
const gallery6 = "/assets/post6.jpg";

const Footer = () => {
  const galleryImages = [
    gallery1,
    gallery2,
    gallery3,
    gallery4,
    gallery5,
    gallery6,
  ];

  const year = new Date().getFullYear();

  return (
    <footer className="bg-black text-gray-300 pt-10 !pb-5 section-gap">
      <div className="max-w-7xl mx-auto border-t  border-gray-600">
        <div className="grid md:grid-cols-3 gap-10 py-15">
          <div>
            <h3 className="text-white text-2xl font-semibold mb-3">
              Information
            </h3>

            <p className="text-gray-400">
              From the moment our company was founded, we have helped our
              clients find exceptional solutions{" "}
              <strong> for their businesses.</strong>
            </p>
          </div>

          {/* Get In Touch */}
          <div>
            <h3 className="text-white text-2xl font-semibold mb-3">
              Get in Touch
            </h3>

            <p className="text-gray-400 mb-1">
              Baird House, 15–17 St Cross St
              <br /> London EC1N 8UW
            </p>
            <p className="text-gray-400 mb-1">+1 (012) 345 6789</p>
            <p className="text-gray-400">username@domain.com</p>
          </div>

          {/* Gallery */}
          <div className="flex flex-wrap gap-3 justify-start md:justify-end">
            {galleryImages.map((img, index) => (
              <Image
                key={index}
                src={img}
                alt={`gallery-${index}`}
                width={100}
                height={100}
                className="rounded w-[90px] h-[70px] object-cover"
              />
            ))}
          </div>
        </div>

        <hr className="border-gray-700 mb-6" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-5">
          <p className="text-gray-400 text-sm">
            © {year} by{" "}
            <Link
              href={"#"}
              target="_blank"
              className="text-white hover:underline"
            >
              Kareem Roshdy
            </Link>{" "}
            Team. All rights reserved.
          </p>

          <div className="flex gap-4">
            <Link
              href={"#"}
              className="text-white border border-gray-500 rounded-full w-10 h-10 flex justify-center items-center hover:bg-white hover:text-black transition-all duration-300"
            >
              <Icon icon={"mdi:facebook"} width={"22"} height={"22"} />
            </Link>

            <Link
              href={"#"}
              className="text-white border border-gray-500 rounded-full w-10 h-10 flex justify-center items-center hover:bg-white hover:text-black transition-all duration-300"
            >
              <Icon icon={"uil:twitter"} width={"22"} height={"22"} />
            </Link>

            <Link
              href={"#"}
              className="text-white border border-gray-500 rounded-full w-10 h-10 flex justify-center items-center hover:bg-white hover:text-black transition-all duration-300"
            >
              <Icon icon={"ri:linkedin-fill"} width={"22"} height={"22"} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

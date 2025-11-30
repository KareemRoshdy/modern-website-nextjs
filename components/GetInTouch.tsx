import { Icon } from "@iconify/react";
import Link from "next/link";

const GetInTouch = () => {
  return (
    <section className="py-[8%]">
      <div className="contact section-gap h-[800px] relative">
        <div className="contact-content w-full lg:w-[60%] lg:flex-row mb-10">
          <span className="text-black bg-primary px-2 py-3 font-semibold text-md sm:text-xl rounded-sm">
            Get in Touch
          </span>

          <h2 className="text-2xl sm:text-6xl font-semibold sm:max-w-3xl mt-5 leading-tight text-white">
            Send Us Your Bright Ideas
          </h2>

          <Link
            href={"/contact"}
            className="text-primary text-3xl lg:text-5xl font-semibold"
          >
            Info@yourcompany.com
          </Link>

          <p className="text-gray-100 text-xl pt-5">
            123 Business Avenue, Los Angeles, CA 900001, United States.
          </p>
        </div>

        <div className="contact-image">
          <div className="cat-img-circle img-circle--1"></div>
          <div className="cat-img-circle img-circle--2"></div>
          <div className="cat-img-circle img-circle--3"></div>

          <ul className="text-white grid grid-cols-2 gap-10 absolute right-0 bottom-60 social-icons">
            <li>
              <Link
                href={"#"}
                className="social-icon relative overflow-hidden p-10 text-xl font-bold h-[100px] rounded-full bg-black flex gap-8 items-center"
              >
                <Icon
                  icon={"ri:facebook-fill"}
                  width={"44"}
                  height={"44"}
                  className="text-black bg-white p-2 rounded-full"
                />

                <span>Facebook</span>
              </Link>
            </li>

            <li>
              <Link
                href={"#"}
                className="social-icon relative overflow-hidden p-10 text-xl font-bold h-[100px] rounded-full bg-black flex gap-8 items-center"
              >
                <Icon
                  icon={"iconoir:instagram"}
                  width={"44"}
                  height={"44"}
                  className="text-black bg-white p-2 rounded-full"
                />

                <span>Instagram</span>
              </Link>
            </li>

            <li>
              <Link
                href={"#"}
                className="social-icon relative overflow-hidden p-10 text-xl font-bold h-[100px] rounded-full bg-black flex gap-8 items-center"
              >
                <Icon
                  icon={"ri:twitter-fill"}
                  width={"44"}
                  height={"44"}
                  className="text-black bg-white p-2 rounded-full"
                />

                <span>Twitter</span>
              </Link>
            </li>

            <li>
              <Link
                href={"#"}
                className="social-icon relative overflow-hidden p-10 text-xl font-bold h-[100px] rounded-full bg-black flex gap-8 items-center"
              >
                <Icon
                  icon={"ri:linkedin-fill"}
                  width={"44"}
                  height={"44"}
                  className="text-black bg-white p-2 rounded-full"
                />

                <span>Linkedin</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;

"use client";

import { testimonials } from "@/constants";
import { Icon } from "@iconify/react";
import { Splide, SplideSlide } from "@splidejs/react-splide";

const Testimonial = () => {
  return (
    <section className="testimonials section-gap flex flex-col lg:flex-row justify-between items-start gap-10">
      <div className="tst-content w-full lg:w-1/2 text-white">
        <h2 className="text-3xl sm:text-6xl font-semibold sm:max-w-3xl my-5 leading-tight text-white">
          Testimonials
        </h2>

        <div className="font-normal text-xl flex items-center">
          4.5{" "}
          <span className="flex text-yellow-400 mx-1">
            <Icon
              icon={"material-symbols:star-rounded"}
              width={"24"}
              height={"24"}
            />
            <Icon
              icon={"material-symbols:star-rounded"}
              width={"24"}
              height={"24"}
            />
            <Icon
              icon={"material-symbols:star-rounded"}
              width={"24"}
              height={"24"}
            />
            <Icon icon={"ic:round-star-half"} width={"24"} height={"24"} />
          </span>{" "}
          rating from all clients
        </div>
      </div>

      <div className="w-full lg:w-1/2 border-l border-white ps-10">
        <Splide
          options={{
            type: "fade",
            rewind: true,
            autoplay: true,
            interval: 4000,
            pauseOnHover: true,
            arrows: false,
            pagination: false,
            speed: 800,
          }}
        >
          {testimonials.map((t) => (
            <SplideSlide key={t.id}>
              <div className="text-white">
                <p className="text-gray-400 text-2xl md:text-3xl max-w-2xl leading-tight mb-6 font-medium ">
                  {t.text}
                </p>

                <div className="">
                  <h3 className="text-2xl md:text-3xl font-semibold">
                    {t.name}
                  </h3>

                  <span className="text-gray-300">{t.role}</span>
                </div>
              </div>
            </SplideSlide>
          ))}
        </Splide>
      </div>
    </section>
  );
};

export default Testimonial;

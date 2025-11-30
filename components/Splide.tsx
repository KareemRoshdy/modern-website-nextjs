"use client";

import "@splidejs/react-splide/css";
import { Splide, SplideSlide } from "@splidejs/react-splide";

const SplideSection = () => {
  const items = [
    "- Creative Direction",
    "- Machine Learning / AI",
    "- Brand Strategy",
    "- Native and Web Apps",
  ];

  return (
    <section className="py-[2%] flex justify-center items-center">
      <div className="w-full overflow-hidden border-t border-white border-b flex justify-center items-center h-full">
        <Splide
          options={{
            type: "loop",
            drag: "free",
            focus: "center",
            autoWidth: true,
            arrows: false,
            pagination: false,
            gap: "3rem",
            autoplay: true,
            interval: 10,
            speed: 30000,
            pauseOnHover: false,
            resetProgress: false,
          }}
        >
          {items.map((text, index) => (
            <SplideSlide key={index}>
              <div
                className="text-[10vw] font-bold uppercase whitespace-nowrap"
                style={{
                  color: "transparent",
                  WebkitTextStroke: "2px #fff",
                }}
              >
                {text}
              </div>
            </SplideSlide>
          ))}
        </Splide>
      </div>
    </section>
  );
};

export default SplideSection;

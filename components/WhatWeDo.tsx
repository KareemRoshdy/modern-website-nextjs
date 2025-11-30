import Image from "next/image";

const serviceIcon1 = "/assets/service-icon1.png";
const serviceIcon2 = "/assets/service-icon2.png";
const serviceIcon3 = "/assets/service-icon3.png";
const serviceIcon4 = "/assets/service-icon4.png";
const serviceIcon5 = "/assets/service-icon5.png";

const WhatWeDo = () => {
  return (
    <section className="service section-gap">
      <div className="service-content">
        <span className="text-black bg-primary px-2 py-3 font-semibold text-md sm:text-xl rounded-sm">
          What we do
        </span>

        <h2 className="text-2xl sm:text-6xl font-semibold max-w-3xl mt-5 leading-tight text-white">
          We’re a full-service agency
        </h2>
      </div>

      <div className="flex flex-col w-full mt-8">
        <div className="service-item w-full flex justify-between items-center border-t border-white/20 border-b py-4 gap-5 flex-col-reverse lg:flex-row">
          <div className="flex lg:items-start flex-col md:flex-row gap-5 md:gap-8 w-full text-white lg:w-1/2">
            <span className="text-2xl font-semibold">01.</span>
            <div className="service-info">
              <h4 className="text-2xl font-semibold pb-0.5">Brand Strategy</h4>

              <p className="text-gray-100 text-lg lg:text-3xl">
                Lorem ipm dolor amet, consectetur adipiing lit Sunt sed ad
                possimus ils magnam maores.
              </p>
            </div>
          </div>
          <div className="service-image w-full lg:w-1/2 flex lg:justify-end lg:items-end">
            <div className="border border-white/20 rounded-full w-[150px] h-[150px] p-3">
              <Image
                src={serviceIcon1}
                alt="service-icon"
                width={150}
                height={150}
                className="invert brightness-0 w-full h-full object-contain rounded-full border border-white/20 p-5"
              />
            </div>
          </div>
        </div>

        <div className="service-item w-full flex justify-between items-center border-t border-white/20 border-b py-4 gap-5 flex-col-reverse lg:flex-row">
          <div className="flex lg:items-start flex-col md:flex-row gap-5 md:gap-8 w-full text-white lg:w-1/2">
            <span className="text-2xl font-semibold">02.</span>
            <div className="service-info">
              <h4 className="text-2xl font-semibold pb-0.5">
                Social Media Campaign
              </h4>

              <p className="text-gray-100 text-lg lg:text-3xl">
                Lorem ipm dolor amet, consectetur adipiing lit Sunt sed ad
                possimus ils magnam maores.
              </p>
            </div>
          </div>
          <div className="service-image w-full lg:w-1/2 flex lg:justify-end lg:items-end">
            <div className="border border-white/20 rounded-full w-[150px] h-[150px] p-3">
              <Image
                src={serviceIcon2}
                alt="service-icon"
                width={100}
                height={100}
                className="invert brightness-0 w-full h-full object-contain rounded-full border border-white/20 p-5"
              />
            </div>
          </div>
        </div>

        <div className="service-item w-full flex justify-between items-center border-t border-white/20 border-b py-4 gap-5 flex-col-reverse lg:flex-row">
          <div className="flex lg:items-start flex-col md:flex-row gap-5 md:gap-8 w-full text-white lg:w-1/2">
            <span className="text-2xl font-semibold">03.</span>
            <div className="service-info">
              <h4 className="text-2xl font-semibold pb-0.5">
                Creative Direction
              </h4>

              <p className="text-gray-100 text-lg lg:text-3xl">
                Lorem ipm dolor amet, consectetur adipiing lit Sunt sed ad
                possimus ils magnam maores.
              </p>
            </div>
          </div>
          <div className="service-image w-full lg:w-1/2 flex lg:justify-end lg:items-end">
            <div className="border border-white/20 rounded-full w-[150px] h-[150px] p-3">
              <Image
                src={serviceIcon3}
                alt="service-icon"
                width={100}
                height={100}
                className="invert brightness-0 w-full h-full object-contain rounded-full border border-white/20 p-5"
              />
            </div>
          </div>
        </div>

        <div className="service-item w-full flex justify-between items-center border-t border-white/20 border-b py-4 gap-5 flex-col-reverse lg:flex-row">
          <div className="flex lg:items-start flex-col md:flex-row gap-5 md:gap-8 w-full text-white lg:w-1/2">
            <span className="text-2xl font-semibold">04.</span>
            <div className="service-info">
              <h4 className="text-2xl font-semibold pb-0.5">
                Machine Learning / AI
              </h4>

              <p className="text-gray-100 text-lg lg:text-3xl">
                Lorem ipm dolor amet, consectetur adipiing lit Sunt sed ad
                possimus ils magnam maores.
              </p>
            </div>
          </div>
          <div className="service-image w-full lg:w-1/2 flex lg:justify-end lg:items-end">
            <div className="border border-white/20 rounded-full w-[150px] h-[150px] p-3">
              <Image
                src={serviceIcon4}
                alt="service-icon"
                width={100}
                height={100}
                className="invert brightness-0 w-full h-full object-contain rounded-full border border-white/20 p-5"
              />
            </div>
          </div>
        </div>

        <div className="service-item w-full flex justify-between items-center border-t border-white/20 border-b py-4 gap-5 flex-col-reverse lg:flex-row">
          <div className="flex lg:items-start flex-col md:flex-row gap-5 md:gap-8 w-full text-white lg:w-1/2">
            <span className="text-2xl font-semibold">05.</span>
            <div className="service-info">
              <h4 className="text-2xl font-semibold pb-0.5">Visual Identity</h4>

              <p className="text-gray-100 text-lg lg:text-3xl">
                Lorem ipm dolor amet, consectetur adipiing lit Sunt sed ad
                possimus ils magnam maores.
              </p>
            </div>
          </div>
          <div className="service-image w-full lg:w-1/2 flex lg:justify-end lg:items-end">
            <div className="border border-white/20 rounded-full w-[150px] h-[150px] p-3">
              <Image
                src={serviceIcon5}
                alt="service-icon"
                width={100}
                height={100}
                className="invert brightness-0 w-full h-full object-contain rounded-full border border-white/20 p-5"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;

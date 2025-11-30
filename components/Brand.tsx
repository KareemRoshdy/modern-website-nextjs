import Image from "next/image";
import Link from "next/link";
import Heading from "./shared/Heading";

const brand1 = "/assets/brand1.png";
const brand2 = "/assets/brand2.png";
const brand3 = "/assets/brand3.png";
const brand4 = "/assets/brand4.png";
const brand5 = "/assets/brand5.png";
const brand6 = "/assets/brand6.png";
const brand7 = "/assets/brand7.png";

const Brand = () => {
  return (
    <section className="bland section-gap">
      <Heading
        subtitle="Fantastic and Premium Clients"
        title="We Have Had the Pleasure of Working with Some Clients"
      />

      <div className="brand-wrapper grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        <Link
          href={"#"}
          className="brand-item cursor-pointer border border-gray-50/20 p-5 relative flex justify-center items-center"
        >
          <Image
            width={200}
            height={200}
            src={brand1}
            alt="brand-image"
            className="object-contain"
          />
          <span>View Website</span>
        </Link>

        <Link
          href={"#"}
          className="brand-item cursor-pointer border border-gray-50/20 p-5 relative flex justify-center items-center"
        >
          <Image
            width={200}
            height={200}
            src={brand2}
            alt="brand-image"
            className="object-contain"
          />
          <span>View Website</span>
        </Link>

        <Link
          href={"#"}
          className="brand-item cursor-pointer border border-gray-50/20 p-5 relative flex justify-center items-center"
        >
          <Image
            width={200}
            height={200}
            src={brand3}
            alt="brand-image"
            className="object-contain"
          />
          <span>View Website</span>
        </Link>

        <Link
          href={"#"}
          className="brand-item cursor-pointer border border-gray-50/20 p-5 relative flex justify-center items-center"
        >
          <Image
            width={200}
            height={200}
            src={brand4}
            alt="brand-image"
            className="object-contain"
          />
          <span>View Website</span>
        </Link>

        <Link
          href={"#"}
          className="brand-item cursor-pointer border border-gray-50/20 p-5 relative flex justify-center items-center"
        >
          <Image
            width={200}
            height={200}
            src={brand5}
            alt="brand-image"
            className="object-contain"
          />
          <span>View Website</span>
        </Link>

        <Link
          href={"#"}
          className="brand-item cursor-pointer border border-gray-50/20 p-5 relative flex justify-center items-center"
        >
          <Image
            width={200}
            height={200}
            src={brand6}
            alt="brand-image"
            className="object-contain"
          />
          <span>View Website</span>
        </Link>

        <Link
          href={"#"}
          className="brand-item cursor-pointer border border-gray-50/20 p-5 relative flex justify-center items-center"
        >
          <Image
            width={200}
            height={200}
            src={brand7}
            alt="brand-image"
            className="object-contain"
          />
          <span>View Website</span>
        </Link>

        <Link
          href={"#"}
          className="brand-item cursor-pointer border border-gray-50/20 p-5 relative flex justify-center items-center"
        >
          <Image
            width={200}
            height={200}
            src={brand2}
            alt="brand-image"
            className="object-contain"
          />
          <span>View Website</span>
        </Link>
      </div>
    </section>
  );
};

export default Brand;

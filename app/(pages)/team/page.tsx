import { team } from "@/constants";
import Image from "next/image";
import Link from "next/link";

const TeamPage = () => {
  return (
    <>
      <section className="section-banner section-gap py-0! h-[500px] bg-[#121212] flex flex-col justify-end items-start text-white w-full">
        <h2 className="text-5xl lg:text-7xl font-semibold w-full lg:max-w-2xl relative pb-3">
          Our Team
        </h2>

        <p className="border-b-2 w-full pb-10 border-gray-300">
          Meet our creativity company family.
        </p>

        <ul className="flex gap-8 py-5">
          <li>
            <Link href={"/"} className="font-normal text-white text-lg">
              Home
            </Link>
          </li>
          <li>
            <Link href={"/team"} className="font-normal text-white text-lg">
              Our Team
            </Link>
          </li>
        </ul>
      </section>

      <section className="py-[8%] px-[12%] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-10">
        {team.map((item) => (
          <Link key={item.id} href={`/team/${item.id}`}>
            <div className="text-center">
              <div className="bg-white overflow-hidden rounded-sm">
                <Image
                  src={item.img}
                  width={500}
                  height={500}
                  alt={item.name}
                  className="object-cover w-full"
                />
              </div>

              <h4 className="text-2xl mt-4 text-white font-semibold">
                {item.name}
              </h4>
              <span className="text-lg text-gray-300">{item.role}</span>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
};

export default TeamPage;

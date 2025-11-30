import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import Heading from "./shared/Heading";
import { members } from "@/constants";

const Team = () => {
  return (
    <section className="team section-gap">
      <Heading
        subtitle="Experts Team Members"
        title="We do awesome Services for our clients."
      />

      <div className="team-wrapper grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
        {members.map((member) => (
          <div
            className="team-item relative overflow-hidden text-white border border-gray-50/20 h-[600px] md:h-[730px] group flex flex-col justify-between cursor-pointer"
            key={member.id}
          >
            {/* Description */}
            <div className="desc p-6 md:p-8 ">
              <div className="mb-4">
                <span className="block text-3xl md:text-5xl group-hover:text-black font-bold leading-tight transition-colors duration-300 ">
                  {member.name}
                </span>

                <span className="block text-gray-100 text-sm md:text-md group-hover:text-black font-semibold transition-colors duration-300 ">
                  {member.role}
                </span>
              </div>

              {/* Social Links */}
              <div className="flex gap-3">
                <Link
                  className="border border-gray-50/20 p-3 md:p-5 rounded-full group-hover:border-black transition-colors duration-300"
                  href={"#"}
                >
                  <Icon
                    icon="ri:facebook-fill"
                    width={"24"}
                    height={"24"}
                    className="group-hover:text-black transition-transform duration-300 group-hover:scale-110:"
                  />
                </Link>

                <Link
                  className="border border-gray-50/20 p-3 md:p-5 rounded-full group-hover:border-black transition-colors duration-300"
                  href={"#"}
                >
                  <Icon
                    icon="flowbite:linkedin-solid"
                    width={"24"}
                    height={"24"}
                    className="group-hover:text-black transition-transform duration-300 group-hover:scale-110:"
                  />
                </Link>
              </div>
            </div>

            {/* Image + Letter */}
            <Image
              src={member.img}
              alt={member.name}
              width={300}
              height={300}
              className="w-full h-auto scale-100 grayscale group-hover:scale-110 group-hover:grayscale-0 transition-all duration-500 ease-[cubic-bezier(0.3,0,0.3,1)]"
            />

            <div
              className="num absolute -right-3 md:-right-5 bottom-0 text-[180px] sm:text-[220px] md:text-[300px] font-bold leading-[0.5] group-hover:text-primary pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.3,0,0.3,1)]"
              style={{
                textShadow:
                  "1px 1px 0 #000, -1px 1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000",
              }}
            >
              <span>{member.letter}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Team;

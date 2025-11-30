import { Projects, WhatWeDo } from "@/components";
import { team } from "@/constants";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const title_icon = "/assets/title_icon.svg";

type TeamDetailsProps = {
  params: Promise<{ teamId: string }>;
};

const TeamDetails = async ({ params }: TeamDetailsProps) => {
  const { teamId } = await params;

  const member = team.find((item) => item.id === +teamId);

  if (!member) return notFound();

  return (
    <>
      <section className="section-banner section-gap py-0! h-[500px] bg-[#121212] flex flex-col justify-end items-start text-white w-full">
        <h2 className="text-5xl lg:text-7xl font-semibold w-full lg:max-w-2xl relative pb-3">
          {member?.name}
          <span className="absolute hidden sm:flex top-0 right-35 w-10 h-10">
            <Image src={title_icon} alt="icon" className="w-full h-full" fill />
          </span>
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
          <li>
            <Link
              href={`/team/${member.id}`}
              className="font-normal text-white text-lg"
            >
              {member.name}
            </Link>
          </li>
        </ul>
      </section>

      <section className="section-gap pb-0!">
        <div className="w-full border border-white h-auto xl:h-[600px] flex justify-between flex-col xl:flex-row items-start gap-10 xl:gap-4 relative xl:p-0 lg:p-20 sm:p-10 p-5">
          <div className="w-full xl:w-fit h-[600px] xl:h-full bg-white xl:p-0 m-0 xl:m-20 rounded-sm overflow-hidden">
            <Image
              src={member.img}
              alt={member.name}
              width={400}
              height={400}
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="w-full xl:w-[60%] xl:p-20 text-white">
            <h4 className="text-5xl font-semibold">{member.name}</h4>
            <span className="text-xl text-gray-300">{member.role}</span>
            <ul>
              <li className="py-4 border-b border-gray-50/20 flex justify-between flex-col sm:flex-row gap-3 sm:gap-0">
                <span className="text-xl font-semibold">Age</span>
                <p className="text-gray-300/80">{member.age}</p>
              </li>

              <li className="py-4 border-b border-gray-50/20 flex justify-between flex-col sm:flex-row gap-3 sm:gap-0">
                <span className="text-xl font-semibold">Location</span>
                <p className="text-gray-300/80">{member.location}</p>
              </li>

              <li className="py-4 border-b border-gray-50/20 flex justify-between flex-col sm:flex-row gap-3 sm:gap-0">
                <span className="text-xl font-semibold">Email</span>
                <p className="text-gray-300/80">{member.email}</p>
              </li>

              <li className="py-4 border-b border-gray-50/20 flex justify-between flex-col sm:flex-row gap-3 sm:gap-0">
                <span className="text-xl font-semibold">Phone No</span>
                <p className="text-gray-300/80">{member.phone}</p>
              </li>
            </ul>

            <div className="text-white flex items-center mt-5 gap-5">
              <Link href={"#"} className="cursor-pointer">
                <Icon
                  icon={"ri:facebook-line"}
                  width={"24"}
                  height={"24"}
                  className="border border-white min-w-10 min-h-10 p-1 rounded-sm"
                />
              </Link>

              <Link href={"#"} className="cursor-pointer">
                <Icon
                  icon={"flowbite:linkedin-solid"}
                  width={"24"}
                  height={"24"}
                  className="border border-white min-w-10 min-h-10 p-1 rounded-sm"
                />
              </Link>
            </div>
          </div>
        </div>

        <p className="text-white pt-5 xl:pt-0 xl:mt-30 pb-4 text-sm md:text-lg">
          Our knowledgeable cost management experts understand the importance of
          delivering a project to meet your expectations in terms of cost, time,
          and quality. We will work with you to find the right, flexible and
          valuable solutions. No matter what sector you operate in, or the
          <b> scale of your project</b> , our team have the experience and
          know-how to support you with your goals.
        </p>

        <p className="text-white text-sm md:text-lg">
          In addition to construction consultancy services{" "}
          <b> Bureau Veritas is a global leader in testing</b> , inspection and
          certification (TIC) and we have more than 190+ years of experience
          meaning that we also can assist you in other areas of your business if
          needed.
        </p>

        <ul className="text-white/80 pt-5 ps-5 space-y-3 list-disc">
          <li>Far curiosity incommode now led smallness allowance.</li>
          <li>Favour bed assure son things yet.</li>
          <li>She consisted consulted elsewhere happiness.</li>
          <li>Widow downs you new shade drift hopes small.</li>
          <li>Interested discretion estimating on stimulated.</li>
        </ul>
      </section>

      <WhatWeDo />

      <Projects />
    </>
  );
};

export default TeamDetails;

import { projects } from "@/constants";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";

const Projects = () => {
  return (
    <section className="featured section-gap">
      <div className="featured-content w-full flex justify-between flex-col lg:flex-row lg:items-end mb-10">
        <div>
          <span className="text-black bg-primary px-2 py-3 font-semibold text-md sm:text-xl rounded-sm">
            Featured Projects
          </span>

          <h2 className="text-2xl sm:text-6xl font-semibold sm:max-w-3xl mt-5 leading-tight text-white">
            Studio Showcase
          </h2>
        </div>

        <Link href={"/projects"} className="btn rounded-sm w-fit">
          <Icon icon="vaadin:plus" width="30" height="30" />
          <span>More Projects</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 text-white gap-10 w-full lg:w-[90%] xl:w-full">
        {projects.map((item) => (
          <div
            key={item.id}
            className="border border-gray-300/20 p-5 cursor-pointer rounded-lg group"
          >
            <div className="h-[550px] w-full rounded-lg overflow-hidden mb-5">
              <Image
                src={item.image}
                alt={item.title}
                width={1000}
                height={1000}
                className="w-full h-full group-hover:scale-110 object-cover transition-all duration-300"
              />
            </div>

            <Link href={`/projects/${item.id}`}>
              <span className="text-white border border-gray-50/20 px-2 py-1 font-semibold text-lg rounded-sm">
                {item.category}
              </span>
              <h3 className="text-2xl sm:text-4xl font-semibold mt-2 hover:text-primary transition-all duration-300">
                {item.title}
              </h3>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;

import Image from "next/image";
import Link from "next/link";
import Heading from "./shared/Heading";
import { blogs } from "@/constants";

const Blog = () => {
  return (
    <section className="blog section-gap">
      <Heading
        subtitle="News & Blog"
        title="Insights, Thoughts, Industry Trends, Marketing Tips"
      />

      <div className="blog-wrapper grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="blog-item group flex flex-col text-white"
          >
            <div className="blog-image overflow-hidden rounded-lg">
              <Image
                width={300}
                height={300}
                src={blog.image}
                alt={blog.title}
                className="group-hover:scale-110 transition-all duration-300"
              />
            </div>

            <div className="blog-content pt-5">
              <p className="text-lg font-semibold pb-2">
                <span className="bg-lime-300 text-black px-3 py-1 rounded-full me-3">
                  {blog.date}
                </span>
                {blog.category}
              </p>

              <Link
                href={`/blog/${blog.id}`}
                className="text-xl font-semibold hover:text-lime-300 transition-all"
              >
                {blog.title}
              </Link>

              <p className="text-md text-gray-300 mt-3">{blog.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Blog;

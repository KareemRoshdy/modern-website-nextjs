"use client";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { useEffect, useState } from "react";

const pages = ["Team", "Services", "Pricing plan", "FAQ"];

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navBg, setNavBg] = useState(false);
  const [openDropDown, setOpenDropDown] = useState("");

  const toggleDropDown = (name: string) => {
    setOpenDropDown(openDropDown === name ? "" : name);
  };

  useEffect(() => {
    const handleScroll = () => {
      setNavBg(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <div
        className={`navbar h-[80px] flex items-center justify-between px-[2%] md:px-[8%] xl:px-[12%] fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          navBg ? "bg-white shadow-lg text-black" : "bg-transparent text-white"
        }`}
      >
        <Link
          href={`/`}
          className={`logo text-xl md:text-4xl font-semibold transition-all duration-500 ${
            navBg ? "text-black" : "text-white"
          }`}
        >
          Kareem<span className="text-primary">Roshdy.</span>
        </Link>

        <div
          className="cursor-pointer z-60"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span
            className={`
            block w-10 h-0.5 transition-all duration-500 
            ${navBg ? "bg-black" : "bg-white"}
            ${menuOpen ? "rotate-45 translate-y-2" : ""}
            `}
          />

          <span
            className={`
            block w-10 h-0.5 mt-3 transition-all duration-500 
            ${navBg ? "bg-black" : "bg-white"}
            ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}
            `}
          />
        </div>
      </div>

      <div
        className={`fixed top-0 left-0 w-full h-screen backdrop-blur-sm bg-black/90 text-white px-[2%] md:px-[8%] xl:px-[12%] z-20 flex flex-col items-start justify-center transform transition-all duration-500 ease-[cubic-bezier(0.77,0,0.75,1)] origin-top
          ${
            menuOpen
              ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
              : "opacity-0 -translate-y-10 scale-y-0 pointer-events-auto"
          }
          `}
      >
        <ul className="space-y-10">
          <li>
            <Link
              href={`/`}
              className="text-4xl lg:text-6xl font-bold"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              href={`/about`}
              className="text-4xl lg:text-6xl font-bold"
              onClick={() => setMenuOpen(false)}
            >
              About
            </Link>
          </li>

          <li className="relative">
            <button
              type="button"
              onClick={() => toggleDropDown("pages")}
              className="flex cursor-pointer items-center text-4xl lg:text-6xl gap-2 font-bold"
            >
              Pages
              <Icon
                icon="ri-arrow-down-s-line"
                width="40"
                hanging="40"
                className={`transition-transform duration-300 ${
                  openDropDown === "pages" ? "rotate-180" : ""
                }`}
              />
            </button>

            <ul
              className={`overflow-hidden transition-all duration-300 
              ${
                openDropDown === "pages"
                  ? "max-h-[400px] opacity-100 mt-3"
                  : "max-h-0 opacity-0"
              }`}
            >
              {pages.map((page) => (
                <Link
                  key={page}
                  href={`/${page.toLocaleLowerCase().replace(/\s/g, "")}`}
                  className="block py-2 text-2xl md:text-3xl lg:text-4xl font-semibold"
                  onClick={() => {
                    setMenuOpen(false);
                    setOpenDropDown("");
                  }}
                >
                  {page}
                </Link>
              ))}
            </ul>
          </li>

          <li>
            <Link
              href={`/projects`}
              className="text-4xl lg:text-6xl font-bold"
              onClick={() => setMenuOpen(false)}
            >
              Projects
            </Link>
          </li>

          <li className="relative">
            <button
              type="button"
              onClick={() => toggleDropDown("blogs")}
              className="flex cursor-pointer items-center text-4xl lg:text-6xl gap-2 font-bold"
            >
              Blog
              <Icon
                icon="ri-arrow-down-s-line"
                width="40"
                hanging="40"
                className={`transition-transform duration-300 ${
                  openDropDown === "blogs" ? "rotate-180" : ""
                }`}
              />
            </button>

            <ul
              className={`overflow-hidden transition-all duration-300 
              ${
                openDropDown === "blogs"
                  ? "max-h-[200px] opacity-100 mt-3"
                  : "max-h-0 opacity-0"
              }`}
            >
              <li>
                <Link
                  href={`/blog`}
                  className="block text-2xl md:text-3xl lg:text-4xl font-bold"
                  onClick={() => {
                    setMenuOpen(false);
                    setOpenDropDown("");
                  }}
                >
                  Blog
                </Link>
              </li>

              <li>
                <Link
                  href={`/blog/${1}`}
                  className="block text-2xl md:text-3xl lg:text-4xl font-bold"
                  onClick={() => {
                    setMenuOpen(false);
                    setOpenDropDown("");
                  }}
                >
                  Blog Derails
                </Link>
              </li>
            </ul>
          </li>

          <li>
            <Link
              href={`/contact`}
              className="text-4xl lg:text-6xl font-bold"
              onClick={() => setMenuOpen(false)}
            >
              Contact Us
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}

export default Nav;

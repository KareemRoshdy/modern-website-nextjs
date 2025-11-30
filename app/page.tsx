import {
  About,
  Counts,
  GetInTouch,
  Hero,
  Projects,
  Services,
  SplideSection,
  Team,
  Testimonial,
  Blog,
  Brand,
} from "@/components";

const HomePage = () => {
  return (
    <>
      {/* Hero */}
      <Hero />

      {/* Services */}
      <Services />

      {/* About */}
      <About />

      {/* Splide */}
      <SplideSection />

      {/* Featured Projects */}
      <Projects />

      {/* Team */}
      <Team />

      {/* Testimonial */}
      <Testimonial />

      {/* Counts */}
      <Counts />

      {/* Get In Touch */}
      <GetInTouch />

      {/* Blog */}
      <Blog />

      {/* Brand */}
      <Brand />
    </>
  );
};

export default HomePage;

interface HeadingProps {
  subtitle: string;
  title: string;
}

const Heading = ({ title, subtitle }: HeadingProps) => {
  return (
    <div className="heading-content w-full lg:w-[60%] lg:flex-row mb-10">
      <span className="text-black bg-primary px-2 py-3 font-semibold text-md sm:text-xl rounded-sm">
        {subtitle}
      </span>

      <h2 className="text-4xl md:text-3xl lg:text-6xl font-semibold sm:max-w-5xl mt-5 leading-tight text-white">
        {title}
      </h2>
    </div>
  );
};

export default Heading;

function Hero() {
  return (
    <div className="flex flex-col items-center pt-44 text-center md:items-start md:text-left mb-32">
      <p className="text-3xl md:text-5xl ">Hey, I'm Jeff Mbithi</p>
      <h1 className="text-5xl md:text-7xl font-bold leading-tight">
        <span className="text-blue-500">Full-Stack</span> <br />
        Software Developer
      </h1>
      <p className="text-2xl text-gray-600 max-w-xl">
        I'm a full-stack software developer based in Nairobi, Kenya.
      </p>
      <div className="flex gap-2 mt-4">
        <button className="border p-1 rounded-lg bg-blue-500 text-white hover:cursor-pointer hover:bg-blue-800">
          Get in touch
        </button>
        <button className="border p-1 rounded-lg hover:text-white hover:cursor-pointer hover:bg-black">
          Browse Projects
        </button>
      </div>
    </div>
  );
}

export default Hero;

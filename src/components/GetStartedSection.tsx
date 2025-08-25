export default function GetStartedSection() {
  return (
    <section
      id="getstarted"
      className="w-full bg-blue-600 py-16 px-6 md:px-12 lg:px-24 rounded-lg shadow-md"
    >
      <div className="flex flex-col items-center text-center text-white max-w-2xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Get started with Homyz
        </h2>
        <p className="text-white/90 text-sm md:text-base mb-6 leading-relaxed">
          Subscribe and find super attractive price quotes from us. <br />
          Find your residence soon
        </p>
        <button className="px-6 py-2 border border-white text-white font-medium rounded-md hover:bg-white hover:text-blue-600 transition duration-300">
          Get Started
        </button>
      </div>
    </section>
  );
}

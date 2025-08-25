export default function Footer() {
  return (
    <footer className="w-full bg-white py-10 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        
        
        <div className="pr-[5%]">
          <h3 className="text-3xl font-bold text-blue-600 flex items-center ">
            Homy<span className="relative inline-block">
                            <span className="absolute -top-0 -right-2  inline-block h-5 w-5 rounded-full bg-[#f19101] z-0" />
                            <span className="relative z-0">z</span>
                        </span>
          </h3>
          <p className="text-gray-500 text-base mt-4 max-w-sm leading-relaxed">
            Our vision is to make all people the best place to live for them.
          </p>
        </div>

        
        <div className="pl-[5%]">
          <h3 className="text-2xl font-extrabold text-blue-950 mb-4">Information</h3>
          <p className="text-gray-500 text-sm mb-6">
            145 New York, FL 5467, USA
          </p>
          <div className="flex flex-wrap gap-8 text-sm font-bold text-gray-700">
            <a href="#property">Property</a>
            <a href="#services">Services</a>
            <a href="#products">Product</a>
            <a href="#about">About Us</a>
          </div>
        </div>

      </div>
    </footer>
  );
}

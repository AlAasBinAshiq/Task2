'use client';
import Image from 'next/image';
import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Residence() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -320 : 320, 
        behavior: 'smooth',
      });
    }
  };

  const residences = [
    { id: 1, price: "47,053", title: "Aliva Priva Jarden", desc: "Spacious villa with a private pool and modern amenities.", img: "/property1.avif" },
    { id: 2, title: "Asatti Garden city", price: "66,353", desc: "Cozy apartment located in the heart of the city.", img: "/property2.jpeg" },
    { id: 3, title: "Chitrlan Puri Serang ", price: "35,853", desc: "Stylish home with open floor plan and garden space.", img: "/property3.jpeg" },
    { id: 4, title: "Aliva Priva Jarden", price: "47,053", desc: "Luxury residence with ocean views and direct beach access.", img: "/property4.jpg" },
    { id: 5, title: "Asatti Garden city", price: "66,353", desc: "High-rise penthouse with panoramic skyline views.", img: "/property5.jpg" },
  ];

  return (
    <section id="residencies" className="bg-[#f9f9fb] py-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
      
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-orange-500">Best Choices</h2>
          <div className="flex items-center justify-between mt-2">
            <h1 className="text-3xl font-extrabold text-blue-950">
              Popular Residencies
            </h1>
            <div className="flex gap-3">
              <button 
                onClick={() => scroll('left')} 
                className="p-2 rounded-full border bg-white shadow hover:bg-gray-100"
              >
                <ChevronLeft className="h-5 w-5 text-gray-600" />
              </button>
              <button 
                onClick={() => scroll('right')} 
                className="p-2 rounded-full border bg-white shadow hover:bg-gray-100"
              >
                <ChevronRight className="h-5 w-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>

       
        <div 
          ref={scrollRef} 
          className="flex gap-10 overflow-x-auto scroll-smooth pb-6 hide-scrollbar"
        >
          {residences.map((res) => (
            <div 
              key={res.id} 
              className="min-w-[280px] flex-shrink-0 rounded-lg overflow-hidden 
                         cursor-pointer transition-transform duration-300 
                         hover:scale-105 bg-white shadow-lg"
            >
             
              <div className="h-40 w-full relative overflow-hidden">
                <Image 
                  src={res.img} 
                  alt={res.title} 
                  fill 
                  className="object-cover" 
                />
              </div>

           
              <div className="pt-3 px-4 pb-4 space-y-2">
                <p className="text-sm font-medium">
                  <span className="text-orange-500">$</span>
                  <span className="text-gray-600 font-bold">{res.price}</span>
                </p>
                <h1 className="text-base font-extrabold text-blue-950">{res.title}</h1>
                <p className="text-xs text-gray-600">{res.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

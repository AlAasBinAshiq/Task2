'use client';
import Image from 'next/image';
import { useState } from 'react';
import { ChevronDown, ShieldCheck, XCircle, BarChart2 } from 'lucide-react';

export default function OurValue() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const values = [
        {
            id: 1,
            title: "Best interest rates on the market",
            desc: "Exercitation in fugiat est ut ad ea cupidatat ut in cupidatat occaecat ut occaecat consequat est minim minim esse tempor laborum consequat esse adipisicing eu reprehenderit enim.",
            icon: <ShieldCheck className="h-5 w-5 text-blue-500" />,
        },
        {
            id: 2,
            title: "Prevent unstable prices",
            desc: "We provide stable pricing options so you can plan your living expenses with confidence.",
            icon: <XCircle className="h-5 w-5 text-blue-500" />,
        },
        {
            id: 3,
            title: "Best price on the market",
            desc: "We offer competitive prices that give you the best deal for your money.",
            icon: <BarChart2 className="h-5 w-5 text-blue-500" />,
        },
    ];

    return (
        <section id="our-value" className="bg-white py-16">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">


                
                <div className="relative flex justify-center items-center">
                    <div className="overflow-hidden border-4 border-white shadow-xl 
                  rounded-t-[400px]  w-[460px] h-[460px]">
                        <Image
                            src="/property3.jpeg"
                            alt="Our Value"
                            width={600}
                            height={600}
                            className="object-cover w-full h-full"
                        />
                    </div>
                </div>


                <div>
                    <h2 className="text-orange-500 font-bold text-xl">Our Value</h2>
                    <h1 className="text-3xl font-extrabold text-blue-950 mt-2">
                        Value We Give to You
                    </h1>
                    <p className="text-gray-600 mt-3 mb-6 text-sm">
                        We always ready to help by providing the best services for you.
                        We believe a good place to live can make your life better.
                    </p>

                    <div className="space-y-4">
                        {values.map((item, index) => (
                            <div
                                key={item.id}
                                className="bg-[#f9f9fb] rounded-lg shadow cursor-pointer transition hover:shadow-md"
                                onClick={() => toggleAccordion(index)}
                            >
                                <div className="flex justify-between items-center px-4 py-3">
                                    <div className="flex items-center gap-3">
                                        {item.icon}
                                        <h3 className="text-blue-950 font-semibold text-sm sm:text-base">
                                            {item.title}
                                        </h3>
                                    </div>
                                    <ChevronDown
                                        className={`h-5 w-5 text-gray-500 transform transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""
                                            }`}
                                    />
                                </div>

                                {openIndex === index && (
                                    <div className="px-4 pb-3 text-sm text-gray-600">
                                        {item.desc}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

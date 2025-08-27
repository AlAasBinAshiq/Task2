'use client';
import { useEffect, useState } from "react";
import Image from 'next/image';
import { motion } from "framer-motion";

export default function Hero() {
    // counters
    const [count1, setCount1] = useState(8900);
    const [count2, setCount2] = useState(1900);
    const [count3, setCount3] = useState(20);

    useEffect(() => {
        // Properly typed animateCounter
        const animateCounter = (
            target: number,
            setter: React.Dispatch<React.SetStateAction<number>>,
            duration = 2000
        ) => {
            let start = 0;
            const step = target / (duration / 20);

            const timer = setInterval(() => {
                start += step;
                if (start >= target) {
                    clearInterval(timer);
                    setter(target);
                } else {
                    setter(Math.floor(start));
                }
            }, 16);
        };

        animateCounter(9000, setCount1);
        animateCounter(2000, setCount2);
        animateCounter(28, setCount3);
    }, []);

    return (
        <section className="relative bg-[#19191a] text-white">
            <div className="mx-auto max-w-7xl px-6 lg:px-20 py-16 lg:py-20 flex flex-col lg:flex-row items-center lg:items-start gap-16">

                {/* Left content */}
                <motion.div
                    initial={{ opacity: 0, y: 80 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="flex-1 max-w-lg text-left"
                >
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mr-0">
                        Discove
                        <span className="relative inline-block">
                            <span className="absolute -top-1 -right-6 -bottom-2 inline-block h-12 w-12 rounded-full bg-[#f19101] z-0" />
                            <span className="relative z-0">r</span>
                        </span>
                        <br />
                        <span>Most Suitable</span> <br />
                        Property
                    </h1>

                    <p className="mt-6 leading-snug text-white/70">
                        Find a variety of properties that suit you very easily.
                        Forget all difficulties in finding a residence for you.
                    </p>

                    {/* Search box */}
                    <div className="mt-12 max-w-xl w-full">
                        <div className="flex items-center overflow-hidden rounded-lg border border-white/10 bg-white shadow-lg">
                            <div className="flex items-center justify-center px-3">
                                <svg
                                    className="h-5 w-5 text-blue-500"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M12 21c4.97-4.97 8-8.48 8-12a8 8 0 10-16 0c0 3.52 3.03 7.03 8 12z"
                                    />
                                    <circle cx="12" cy="9" r="2.5" fill="currentColor" />
                                </svg>
                            </div>

                            <input
                                type="text"
                                placeholder="Enter location"
                                className="flex-1 px-3 py-3 text-sm bg-transparent text-black placeholder-gray-400 focus:outline-none"
                            />

                            <button className="h-full bg-blue-500 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-600 transition">
                                Search
                            </button>
                        </div>
                    </div>

                    {/* Counters */}
                    <div className="mt-10 flex gap-8">
                        <div>
                            <p className="text-3xl ">{count1.toLocaleString()}+</p>
                            <p className="text-xs text-white/60">Premium Product</p>
                        </div>
                        <div>
                            <p className="text-3xl ">{count2.toLocaleString()}+</p>
                            <p className="text-xs text-white/60">Happy Customer</p>
                        </div>
                        <div>
                            <p className="text-3xl ">{count3.toLocaleString()}+</p>
                            <p className="text-xs text-white/60">Awards Winning</p>
                        </div>
                    </div>
                </motion.div>

                {/* Right image */}
                <motion.div
                    initial={{ opacity: 0, x: 120 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
                    className="flex-1 relative w-full max-w-md"
                >
                    <div className="relative flex justify-center items-center">
                        <div className="overflow-hidden border-4 border-white shadow-xl 
                                      rounded-t-[400px] w-[460px] h-[460px]">
                            <Image
                                src="/property.jpg"
                                alt="Our Value"
                                width={600}
                                height={600}
                                className="object-cover w-full h-full"
                            />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

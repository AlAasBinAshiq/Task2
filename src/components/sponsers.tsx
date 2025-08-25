'use client';
import Image from 'next/image';

export default function Sponsors() {
  return (
    <section className="bg-[#f0f0f8] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-16 items-center justify-items-center">
          <Image src="/logo1.png" alt="Sponsor 1" width={150} height={60} className="grayscale opacity-70" />
          <Image src="/logo2.png" alt="Sponsor 2" width={150} height={60} className="grayscale opacity-70" />
          <Image src="/logo3.png" alt="Sponsor 3" width={150} height={60} className="grayscale opacity-70" />
          <Image src="/logo4.png" alt="Sponsor 4" width={150} height={60} className="grayscale opacity-70" />
        </div>
      </div>
    </section>
  );
}

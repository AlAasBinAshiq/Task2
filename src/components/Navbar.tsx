'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { label: 'Residencies', href: '#residencies' },
  { label: 'Our Value', href: '#our-value' },
  { label: 'Contact Us', href: '#contact' },
  { label: 'Get Started', href: '#getstarted' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener('resize', close);
    window.addEventListener('scroll', close);
    return () => {
      window.removeEventListener('resize', close);
      window.removeEventListener('scroll', close);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0f0f10]/80 backdrop-blur supports-[backdrop-filter]:bg-[#0f0f10]/70">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
    
        <Link href="/" className="relative select-none">
          <span className="text-2xl font-extrabold tracking-tight text-white">
            Homy<span className="relative inline-block">
                            <span className="absolute -top-1 -right-3  inline-block h-5 w-5 rounded-full bg-blue-700 z-0" />
                            <span className="relative z-0">Z</span>
                        </span>
          </span>
          
        </Link>

        
        <div className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-sm font-medium text-white/80 transition hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="googlechrome://www.google.com" 
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-blue-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:bg-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            Contact
          </a>
        </div>

        <button
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-white/80 ring-1 ring-white/10 transition hover:bg-white/5 lg:hidden"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M4 6h16M4 12h16M4 18h16"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </nav>

    
      {open && (
        <div className="lg:hidden">
          <div className="border-t border-white/10 bg-[#0f0f10]/95 px-4 pb-6 pt-2 backdrop-blur sm:px-6">
            <ul className="space-y-2 py-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2 text-base font-medium text-white/90 transition hover:bg-white/5 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

     
            <a
              href="googlechrome://www.google.com" 
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-xl bg-blue-500 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:bg-blue-600"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

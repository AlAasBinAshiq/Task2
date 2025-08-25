import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'Real Estate',
  description: 'Find a variety of properties that suit you.',
  icons: {
    icon: "favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#0b0b0c] text-white antialiased">
        <Navbar />
    
        <main className="pt-16">{children}</main>
      </body>
    </html>
  );
}

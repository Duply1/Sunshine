"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🌻</span>
            <span className="text-xl font-bold text-amber-600">Sunshine Kids</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="#programs" className="text-gray-600 hover:text-amber-600 font-medium transition-colors">Programs</Link>
            <Link href="#about" className="text-gray-600 hover:text-amber-600 font-medium transition-colors">About Us</Link>
            <Link href="#features" className="text-gray-600 hover:text-amber-600 font-medium transition-colors">Why Us</Link>
<Link href="#contact" className="bg-amber-500 hover:bg-amber-600 text-white px-5 py-2 rounded-full font-semibold transition-colors">
              Enroll Now
            </Link>
          </div>

          <button
            className="md:hidden p-2 text-gray-600"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span className={`block h-0.5 bg-current transition-transform ${isOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block h-0.5 bg-current transition-opacity ${isOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 bg-current transition-transform ${isOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-4">
          <Link href="#programs" className="text-gray-600 hover:text-amber-600 font-medium" onClick={() => setIsOpen(false)}>Programs</Link>
          <Link href="#about" className="text-gray-600 hover:text-amber-600 font-medium" onClick={() => setIsOpen(false)}>About Us</Link>
          <Link href="#features" className="text-gray-600 hover:text-amber-600 font-medium" onClick={() => setIsOpen(false)}>Why Us</Link>
<Link href="#contact" className="bg-amber-500 text-white px-5 py-2 rounded-full font-semibold text-center" onClick={() => setIsOpen(false)}>
            Enroll Now
          </Link>
        </div>
      )}
    </nav>
  );
}

"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function ClientNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black text-white border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

   
        <Link href="/" className="text-2xl font-bold tracking-wide">
          Barber<span className="text-yellow-400">Shop</span>
        </Link>

       
        <ul className="hidden md:flex gap-8 text-sm font-medium">
          <li>
            <Link href="/" className="hover:text-yellow-400 transition">
              Home
            </Link>
          </li>
          <li>
            <Link href="/user/component/services" className="hover:text-yellow-400 transition">
              Services
            </Link>
          </li>
          <li>
            <Link href="/user/component/about" className="hover:text-yellow-400 transition">
              About
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-yellow-400 transition">
              Contact
            </Link>
          </li>
        </ul>

        <div className="hidden md:flex gap-4">
          <Link
            href="/auth/login"
            className="px-5 py-2 border border-yellow-400 rounded-full text-yellow-400 hover:bg-yellow-400 hover:text-black transition"
          >
            Login
          </Link>
          <Link
            href="/auth/register"
            className="px-5 py-2 bg-yellow-400 rounded-full text-black font-semibold hover:bg-yellow-500 transition"
          >
            Register
          </Link>
        </div>

       
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

     
      {open && (
        <div className="md:hidden bg-black border-t border-gray-800 px-6 py-6 space-y-4">
          <Link href="/" onClick={() => setOpen(false)} className="block hover:text-yellow-400">
            Home
          </Link>
          <Link href="/services" onClick={() => setOpen(false)} className="block hover:text-yellow-400">
            Services
          </Link>
          <Link href="/about" onClick={() => setOpen(false)} className="block hover:text-yellow-400">
            About
          </Link>
          <Link href="/contact" onClick={() => setOpen(false)} className="block hover:text-yellow-400">
            Contact
          </Link>

          <div className="pt-4 border-t border-gray-700 space-y-3">
            <Link
              href="/auth/login"
              onClick={() => setOpen(false)}
              className="block text-center border border-yellow-400 py-2 rounded-full text-yellow-400 hover:bg-yellow-400 hover:text-black transition"
            >
              Login
            </Link>
            <Link
              href="/auth/register"
              onClick={() => setOpen(false)}
              className="block text-center bg-yellow-400 py-2 rounded-full text-black font-semibold hover:bg-yellow-500 transition"
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

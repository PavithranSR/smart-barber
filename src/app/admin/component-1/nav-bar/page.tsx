"use client";
import React, { useState } from "react";
import { Bell } from "lucide-react";
import Link from "next/link";


export default function Navbar() {
  const [open, setOpen] = useState(false);
  const hasNotification = true;

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black text-white shadow-lg">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          
         
          <div className="text-2xl font-bold tracking-wider">
            BarberShop
          </div>

          
          <ul className="hidden md:flex space-x-6">
            <Link href="/admin">
              <li className="text-yellow-400 cursor-pointer">Home</li>
            </Link>
            <Link href="/admin/component-1/services">
              <li className="hover:text-yellow-400 cursor-pointer">Services</li>
            </Link>
            <Link href="/admin/appointments"><li className="hover:text-yellow-400 cursor-pointer">Appointments</li></Link>
            <li className="hover:text-yellow-400 cursor-pointer">Contact</li>
          </ul>

          
          <div className="hidden md:flex items-center gap-5">
            
            
            <button className="relative">
              <Link href="/admin/notifications">
              <Bell className="h-6 w-6 hover:text-yellow-400 transition" />
              {hasNotification && (
                <span className="absolute -top-1 -right-1 h-2.5 w-2.5 bg-red-500 rounded-full"></span>
              )}
              </Link>
            </button>

            <button className="relative overflow-hidden px-6 py-2 rounded-full border border-yellow-500 font-semibold text-yellow-400 group">
              <span className="absolute inset-0 bg-yellow-500 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300"></span>
              <Link href="/admin/component-1/services/register">
                <span className="relative z-10 group-hover:text-black transition-colors duration-300">
                  Add New Service
                </span>
              </Link>
            </button>
          </div>

          
          <button
            className="md:hidden text-2xl"
            onClick={() => setOpen(!open)}
            aria-label="Toggle Menu"
          >
            ☰
          </button>
        </div>

        
        {open && (
          <div className="md:hidden mt-4 bg-black rounded-lg p-4 space-y-3 border border-gray-700">
            <Link href="/admin">
              <p className="hover:text-yellow-400 cursor-pointer">Home</p>
            </Link>
            <Link href="/admin/component-1/services">
              <p className="hover:text-yellow-400 cursor-pointer">Services</p>
            </Link>
            <p className="hover:text-yellow-400 cursor-pointer">Appointments</p>
            <p className="hover:text-yellow-400 cursor-pointer">Contact</p>

           
            <div className="flex items-center gap-3 pt-2">
              <Bell className="h-5 w-5" />
              <span className="text-sm">Notifications</span>
              {hasNotification && (
                <span className="h-2 w-2 bg-red-500 rounded-full"></span>
              )}
            </div>

            <div className="flex flex-col space-y-2 pt-2">
              {/* <button className="bg-yellow-500 hover:bg-yellow-600 py-2 rounded-md transition">
                Login
              </button>
              <button className="bg-yellow-500 hover:bg-yellow-600 py-2 rounded-md transition">
                Sign Up
              </button> */}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

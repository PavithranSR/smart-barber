import React from "react";
import Link from "next/link";

const Hero: React.FC = () => {
  return (
    <header
      className="
        relative
        pt-20 sm:pt-24
        min-h-screen
        flex
        items-center
        justify-center
        bg-[url('https://airows.com/.image/t_share/MTM4NTIyNjM5MjE5MTA3MjM5/baxterfinley---2016-best-barber-shopsjpg.jpg')]
        bg-cover
        bg-center
        overflow-hidden
      "
    >
      
      <div className="absolute inset-0 bg-black/50"></div>

     
      <div className="relative z-10 text-center px-4 sm:px-6 text-white max-w-3xl">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
          Classic Barber Experience
        </h1>

        <p className="text-base sm:text-lg mb-6 drop-shadow-md">
          Cut, Trim & Grooming — Where Style Meets Tradition
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="/admin/appointments"
            className="bg-red-600 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:bg-red-700 transition inline-block"
          >
            Appointments
          </Link>

          
        </div>
      </div>
    </header>
  );
};

export default Hero;

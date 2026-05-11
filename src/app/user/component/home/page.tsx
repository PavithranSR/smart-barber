import React from "react";
import Link from "next/link";

export default function HeroClient() {
  return (
    <header
      className="
        relative
        pt-24
        min-h-screen
        flex
        items-center
        justify-center
        bg-[url('https://airows.com/.image/t_share/MTM4NTIyNjM5MjE5MTA3MjM5/baxterfinley---2016-best-barber-shopsjpg.jpg')]
        bg-cover
        bg-center
      "
    >
     
      <div className="absolute inset-0 bg-black/60"></div>

     
      <div className="relative z-10 max-w-4xl text-center px-6 text-white">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-5">
          Premium Barber Services <br />
          <span className="text-yellow-400">For Modern Gentlemen</span>
        </h1>

        <p className="text-lg md:text-xl text-gray-200 mb-8">
          Experience expert haircuts, beard grooming, styling, and spa treatments
          delivered by professional barbers — book your slot in seconds.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="/user/book"
            className="bg-yellow-400 text-black font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-yellow-500 transition"
          >
            Register & Book Now
          </Link>

          <Link
            href="/user/event-booking"
            className="border border-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-black transition"
          >
            event & book now
          </Link>
        </div>

        
        <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-gray-300">
          <span>✔ Professional Barbers</span>
          <span>✔ Hygienic Tools</span>
          <span>✔ Online Booking</span>
          <span>✔ Secure Payments</span>
        </div>
      </div>
    </header>
  );
}

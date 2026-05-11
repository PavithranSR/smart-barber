import React from "react";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 pt-16">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4 tracking-wider">
            BarberShop
          </h2>
          <p className="text-sm leading-relaxed">
            Classic cuts, modern style. Experience professional grooming with
            expert barbers and premium service.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-400 mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-yellow-400 cursor-pointer">Home</li>
            <li className="hover:text-yellow-400 cursor-pointer">Services</li>
            <li className="hover:text-yellow-400 cursor-pointer">Appointments</li>
            <li className="hover:text-yellow-400 cursor-pointer">About Us</li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-400 mb-4">
            Our Services
          </h3>
          <ul className="space-y-2 text-sm">
            <li>Hair Cut</li>
            <li>Beard Trim</li>
            <li>Hair Styling</li>
            <li>Facial & Grooming</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-400 mb-4">
            Contact Us
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              📍 45, Main Street, Chennai, India
            </li>
            <li>
              📞 +91 98765 43210
            </li>
            <li>
              ✉️ support@barbershop.com
            </li>
          </ul>

          {/* Social Media */}
          <div className="flex gap-4 flex-wrap mt-4">
            <span className="hover:text-yellow-400 cursor-pointer">Facebook</span>
            <span className="hover:text-yellow-400 cursor-pointer">Instagram</span>
            <span className="hover:text-yellow-400 cursor-pointer">Twitter</span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-12 py-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} BarberShop. All Rights Reserved.
      </div>
    </footer>
  );
}

import React from "react";

export default function Header() {
  return (
    <header className="bg-blue-700 text-white shadow-lg">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div>
          <a
            href="/"
            className="text-2xl font-bold hover:text-orange-300 transition-colors"
          >
            V-Tourist
          </a>
        </div>

        <ul className="flex space-x-8">
          <li>
            <a
              href="/"
              className="font-medium hover:text-orange-300 transition-colors"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="/about"
              className="font-medium hover:text-orange-300 transition-colors"
            >
              About
            </a>
          </li>
          <li>
            <a
              href="/booking"
              className="font-medium hover:text-orange-300 transition-colors"
            >
              Booking
            </a>
          </li>
          <li>
            <a
              href="/contact"
              className="font-medium hover:text-orange-300 transition-colors"
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

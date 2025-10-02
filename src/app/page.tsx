"use client";
import Image from "next/image";
import Link from "next/link";

export default function Evently() {
  return (
    <main className="bg-gradient-to-b from-pink-50 to-white text-gray-900">
      {/* Navbar */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="container mx-auto flex justify-between items-center p-5">
          <h1 className="text-2xl font-extrabold text-pink-700 italic">💍 Evently</h1>
          <ul className="flex gap-8 text-lg italic">
            <li><Link href="#home" className="hover:text-pink-600">Home</Link></li>
            <li><Link href="#about" className="hover:text-pink-600">About</Link></li>
            <li><Link href="#services" className="hover:text-pink-600">Services</Link></li>
            <li><Link href="#contact" className="hover:text-pink-600">Contact</Link></li>
          </ul>
        </nav>
      </header>

      {/* Hero Banner */}
      <section
        id="home"
        className="relative h-[70vh] flex items-center justify-center text-center text-white"
      >
        <Image
          src="/event-banner.jpg"
          alt="Event Banner"
          layout="fill"
          objectFit="cover"
          className="z-[-1] brightness-75"
        />
        <div className="bg-black/40 p-10 rounded-2xl max-w-3xl">
          <h2 className="text-5xl md:text-6xl font-extrabold italic mb-6">
            Make Your Events Memorable
          </h2>
          <p className="text-xl italic">
            Event Planning | Weddings | Corporate Parties 🎉
          </p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold italic text-pink-700 mb-8">About Us</h2>
        <p className="text-lg italic text-gray-700 max-w-3xl mx-auto">
          Evently is your trusted partner in planning weddings, birthdays, and
          corporate events. We bring creativity, passion, and attention to detail
          to every event we design. From concept to execution, we make your
          moments unforgettable.
        </p>
      </section>

      {/* 2 Pictures Section */}
      <section className="container mx-auto py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <Image
            src="/ed.jpg"
            alt="Event Decoration"
            width={600}
            height={400}
            className="rounded-2xl shadow-lg"
          />
          <Image
            src="/wd.jpg"
            alt="Wedding Ceremony"
            width={600}
            height={400}
            className="rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold italic text-pink-700 mb-12">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold italic">💒 Wedding Planning</h3>
            <p className="italic text-gray-700">
              Complete wedding arrangements with stunning decor and catering.
            </p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold italic">🎂 Birthday Parties</h3>
            <p className="italic text-gray-700">
              Celebrate birthdays with creative themes and memorable surprises.
            </p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold italic">🏢 Corporate Events</h3>
            <p className="italic text-gray-700">
              Professional event planning for business meetings and conferences.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold italic text-pink-700 mb-8">Contact Us</h2>
        <p className="text-lg italic text-gray-700 max-w-2xl mx-auto mb-12">
          Ready to plan your dream event? Get in touch with us today 🎊
        </p>
        <div className="max-w-lg mx-auto bg-white p-8 rounded-2xl shadow-lg space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border p-3 rounded-md"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border p-3 rounded-md"
          />
          <textarea
            placeholder="Your Message"
            className="w-full border p-3 rounded-md"
          ></textarea>
          <button className="bg-pink-600 text-white w-full py-3 rounded-full hover:bg-pink-700 transition">
            Send Message
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-pink-700 py-6 text-center text-white">
        <p className="italic">© 2025 Evently. Making Events Memorable 🎉</p>
      </footer>
    </main>
  );
}

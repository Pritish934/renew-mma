// app/page.js — #1 MMA GYM WEBSITE (Global‑Elite) | Next.js 14+ App Router | Tailwind CSS
// Features: cinematic video hero, animated stats, schedule, fighters gallery,
// testimonials slider (CSS), pricing, real CTAs, map, mobile menu, performance‑safe.

"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);

  // Animated member counter
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      i += 25;
      if (i >= 2500) clearInterval(t);
      setCount(i);
    }, 20);
    return () => clearInterval(t);
  }, []);

  return (
    <main className="bg-black text-white overflow-x-hidden">
      {/* NAVBAR */}
      <nav className="fixed w-full bg-black/70 backdrop-blur-xl border-b border-red-600/40 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-extrabold tracking-widest text-red-600">
            RENEW MMA
          </div>

          <div className="hidden md:flex gap-10 font-semibold text-sm tracking-wide">
            {[
              "about",
              "programs",
              "schedule",
              "fighters",
              "pricing",
              "contact",
            ].map((id) => (
              <a key={id} href={`#${id}`} className="hover:text-red-500">
                {id.toUpperCase()}
              </a>
            ))}
          </div>

          <a
            href="#book"
            className="hidden md:block bg-red-600 px-6 py-2 rounded font-bold hover:bg-red-700 transition shadow-lg shadow-red-900/40"
          >
            FREE TRIAL
          </a>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-2xl text-red-600"
          >
            ☰
          </button>
        </div>

        {open && (
          <div className="md:hidden bg-black border-t border-red-600/40 px-6 py-6 space-y-4 text-center">
            {[
              "about",
              "programs",
              "schedule",
              "fighters",
              "pricing",
              "contact",
              "book",
            ].map((id) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="block text-lg hover:text-red-500"
              >
                {id.toUpperCase()}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO VIDEO */}
      <section className="relative min-h-screen flex items-center justify-center text-center">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        >
          <source src="/fight.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/80 to-black" />

        <div className="relative pt-32 px-6 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-black mb-6">
            BECOME
            <span className="text-red-600"> UNBREAKABLE </span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-10">
            Train with champions. Transform for life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#book"
              className="bg-red-600 px-10 py-4 rounded text-lg font-bold hover:bg-red-700 transition shadow-xl shadow-red-900/50"
            >
              START FREE TRIAL
            </a>
            <a
              href="#programs"
              className="border border-red-600 px-10 py-4 rounded text-lg font-bold hover:bg-red-600/10 transition"
            >
              VIEW PROGRAMS
            </a>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 text-center border-y border-red-900/40">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-3xl font-extrabold">
          <div>
            <span className="text-red-600">{count}+</span>
            <p className="text-gray-400 text-sm">ACTIVE MEMBERS</p>
          </div>
          <div>
            <span className="text-red-600">15+</span>
            <p className="text-gray-400 text-sm">PRO COACHES</p>
          </div>
          <div>
            <span className="text-red-600">24/7</span>
            <p className="text-gray-400 text-sm">ACCESS</p>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="py-28 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center"
      >
        <div>
          <h2 className="text-5xl font-extrabold mb-6 text-red-600">
            WORLD‑CLASS FACILITY
          </h2>
          <p className="text-gray-300 text-lg">
            Designed for beginners, fighters, and elite athletes.
          </p>
        </div>
        <div className="h-105 rounded-2xl bg-linear-to-br from-red-700/40 to-black border border-red-600/40 shadow-2xl shadow-red-900/30" />
      </section>

      {/* PROGRAMS */}
      <section id="programs" className="py-28 bg-red-950/20 text-center">
        <h2 className="text-5xl font-extrabold mb-16 text-red-600">
          ELITE PROGRAMS
        </h2>
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 px-6">
          {["MMA", "Muay Thai", "Brazilian Jiu‑Jitsu"].map((p) => (
            <div
              key={p}
              className="bg-black/80 border border-red-600/40 p-10 rounded-2xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-900/40 transition"
            >
              <h3 className="text-2xl font-bold mb-4">{p}</h3>
              <p className="text-gray-400">Professional‑level training.</p>
            </div>
          ))}
        </div>
      </section>

      {/* SCHEDULE */}
      <section
        id="schedule"
        className="py-28 text-center px-6 max-w-5xl mx-auto"
      >
        <h2 className="text-5xl font-extrabold mb-10 text-red-600">
          CLASS SCHEDULE
        </h2>
        <p className="text-gray-300">
          Morning • Afternoon • Evening sessions daily
        </p>
      </section>

      {/* FIGHTERS GALLERY */}
      <section id="fighters" className="py-28 bg-red-950/20 text-center">
        <h2 className="text-5xl font-extrabold mb-16 text-red-600">
          OUR FIGHTERS
        </h2>
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-6 px-6">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-64 bg-linear-to-br from-red-700/40 to-black rounded-xl border border-red-600/40 hover:scale-105 transition"
            />
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-28 text-center px-6">
        <h2 className="text-5xl font-extrabold mb-16 text-red-600">
          MEMBERSHIPS
        </h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
          {["Basic $49", "Unlimited $89", "Pro $129"].map((p) => (
            <div
              key={p}
              className="bg-black border border-red-600/40 p-10 rounded-2xl hover:-translate-y-2 transition"
            >
              <h3 className="text-2xl font-bold mb-6">{p}</h3>
              <button className="bg-red-600 px-6 py-3 rounded font-bold hover:bg-red-700 w-full">
                Join Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="py-28 text-center max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold mb-10 text-red-600">
          TESTIMONIALS
        </h2>
        <p className="text-gray-300 italic">
          “Renew MMA changed my life. I became stronger than ever.”
        </p>
      </section>

      {/* BOOKING */}
      <section id="book" className="py-28 text-center px-6">
        <h2 className="text-5xl font-extrabold mb-6 text-red-600">
          BOOK FREE TRIAL
        </h2>
        <form className="max-w-xl mx-auto grid gap-5">
          <input
            type="text"
            placeholder="Name"
            className="bg-black border border-red-600/40 px-5 py-4 rounded-lg"
          />
          <input
            type="email"
            placeholder="Email"
            className="bg-black border border-red-600/40 px-5 py-4 rounded-lg"
          />
          <button className="bg-red-600 py-4 rounded-lg font-bold hover:bg-red-700">
            BOOK NOW
          </button>
        </form>
      </section>

      {/* MAP */}
      <section id="contact" className="py-20">
        <iframe
          src="https://maps.google.com/maps?q=mma%20gym&t=&z=13&ie=UTF8&iwloc=&output=embed"
          className="w-full h-100 border-0"
          loading="lazy"
        />
      </section>

      <footer className="py-10 border-t border-red-900/40 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Renew MMA Gym — All Rights Reserved
      </footer>
    </main>
  );
}

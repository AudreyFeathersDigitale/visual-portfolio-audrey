"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F4F1] text-[#111111] antialiased">
      <header className="fixed left-1/2 top-5 z-50 w-full max-w-[1200px] -translate-x-1/2 px-6">
        <div className="flex items-center justify-between rounded-full border border-black/10 bg-white/70 px-3 py-3 shadow-[0_20px_80px_rgba(0,0,0,0.08)] backdrop-blur-xl">
          <div className="rounded-full bg-black px-5 py-3 text-xs font-black uppercase tracking-[0.24em] text-white">
            Studio Feed
          </div>

          <nav className="hidden rounded-full bg-[#F3ECE8] p-1 text-xs font-black uppercase tracking-[0.16em] text-black/45 md:flex">
            <button
              onClick={() => router.push("/reels")}
              className="rounded-full px-5 py-3 hover:bg-white hover:text-black"
            >
              Réels
            </button>
            <button
              onClick={() => router.push("/carrousels")}
              className="rounded-full px-5 py-3 hover:bg-white hover:text-black"
            >
              Carrousels
            </button>
            <a href="#contact" className="rounded-full px-5 py-3 hover:bg-white hover:text-black">
              Contact
            </a>
          </nav>

          <button
            onClick={() => router.push("/reels")}
            className="rounded-full bg-[#FF4D9D] px-5 py-3 text-xs font-black uppercase tracking-widest text-white transition hover:bg-black"
          >
            Explorer
          </button>
        </div>
      </header>

      <section className="relative min-h-screen">
        <div className="absolute right-[-10rem] top-20 h-[30rem] w-[30rem] rounded-full bg-[#FF4D9D]/20 blur-3xl" />
        <div className="absolute bottom-[-10rem] left-[-10rem] h-[30rem] w-[30rem] rounded-full bg-[#FFD6E8]/60 blur-3xl" />

        <div className="relative z-10 mx-auto grid min-h-screen w-full max-w-[1200px] items-center gap-12 px-6 pt-32 lg:grid-cols-[1fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-6 text-xs font-black uppercase tracking-[0.38em] text-[#FF4D9D]">
              Social-first visual portfolio
            </p>

            <h1 className="max-w-3xl text-[12vw] font-black uppercase leading-[0.82] tracking-[-0.08em] md:text-[7vw] lg:text-[5.2vw]">
              Designed to be watched.
            </h1>

            <p className="mt-8 max-w-md text-lg text-black/55">
              Réels, carrousels et systèmes visuels pensés pour capter
              l’attention et marquer les esprits.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => router.push("/reels")}
                className="rounded-full bg-black px-6 py-3 text-sm font-black uppercase tracking-widest text-white transition hover:bg-[#FF4D9D]"
              >
                Voir les réels
              </button>

              <button
                onClick={() => router.push("/carrousels")}
                className="rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-black uppercase tracking-widest text-black transition hover:border-[#FF4D9D] hover:text-[#FF4D9D]"
              >
                Voir les carrousels
              </button>
            </div>
          </motion.div>

          <div className="relative mx-auto h-[600px] w-full max-w-[430px]">
            <motion.button
              layoutId="main-phone"
              onClick={() => router.push("/reels")}
              whileHover={{ scale: 1.035 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 120, damping: 18 }}
              className="group absolute left-1/2 top-1/2 h-[520px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-[3rem] border border-black/10 bg-black p-3 text-left shadow-[0_40px_120px_rgba(0,0,0,0.25)]"
            >
              <div className="relative h-full overflow-hidden rounded-[2.2rem] bg-[#111]">
                <video
                  src="/reels/reel-01.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/20" />

                <div className="absolute bottom-8 left-6 right-6 text-white">
                  <p className="mb-2 text-xs font-black uppercase tracking-[0.25em] text-white/60">
                    Click to explore
                  </p>
                  <h2 className="text-3xl font-black uppercase leading-none">
                    Open reels
                  </h2>
                </div>
              </div>
            </motion.button>

            <motion.div
              initial={{ opacity: 0, x: -30, rotate: -10 }}
              animate={{ opacity: 1, x: 0, rotate: -8 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="absolute left-[-18px] top-[95px] z-20 w-[220px] rotate-[-8deg] rounded-[2rem] bg-white p-3 shadow-xl transition duration-500 hover:-translate-y-4 hover:scale-105"
            >
              <img
                src="/thumbnails/carrousel-01.png"
                alt="Dépendance invisible"
                className="aspect-square w-full rounded-[1.4rem] bg-white object-contain"
              />
              <p className="mt-3 text-xs font-black uppercase tracking-widest text-black/50">
                Carousel
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30, rotate: 8 }}
              animate={{ opacity: 1, x: 0, rotate: 6 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="absolute right-[-18px] top-[165px] z-20 w-[220px] rotate-[6deg] rounded-[2rem] bg-white p-3 shadow-xl transition duration-500 hover:-translate-y-4 hover:scale-105"
            >
              <img
                src="/thumbnails/carrousel-02.png"
                alt="Confrontation"
                className="aspect-square w-full rounded-[1.4rem] bg-white object-contain"
              />
              <p className="mt-3 text-xs font-black uppercase tracking-widest text-black/50">
                Visual system
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto w-full max-w-[1200px] px-6 pb-20">
        <div className="rounded-[3rem] border border-black/10 bg-white/70 p-10 shadow-sm backdrop-blur-xl">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.38em] text-[#FF4D9D]">
            Contact
          </p>

          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <h2 className="max-w-2xl text-5xl font-black uppercase leading-[0.85] tracking-[-0.06em] md:text-7xl">
              Let’s make it visual.
            </h2>

            <a
              href="mailto:contact@email.com"
              className="w-fit rounded-full bg-[#FF4D9D] px-6 py-3 text-sm font-black uppercase tracking-widest text-white transition hover:bg-black"
            >
              mouton.audrey70@gmail.com
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
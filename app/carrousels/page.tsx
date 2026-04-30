"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";

const carousels = [
  {
    cover: "/thumbnails/carrousel-01.png",
    title: "Dépendance invisible",
    description: "Structure pensée pour maximiser la rétention.",
    slides: [
      "/carrousels/dependance/slide-01.png",
      "/carrousels/dependance/slide-02.png",
      "/carrousels/dependance/slide-03.png",
      "/carrousels/dependance/slide-04.png",
      "/carrousels/dependance/slide-05.png",
      "/carrousels/dependance/slide-06.png",
    ],
  },
  {
    cover: "/thumbnails/carrousel-02.png",
    title: "Confrontation",
    description: "Ton système fait douter.",
    slides: [
      "/carrousels/dependance/slide-001.png",
      "/carrousels/dependance/slide-002.png",
      "/carrousels/dependance/slide-003.png",
    ],
  },
  {
    cover: "/thumbnails/carrousel-03.png",
    title: "Illusion de progression",
    description: "Tu avances… mais rien ne se stabilise.",
    slides: [
      "/carrousels/dependance/slide-0001.png",
      "/carrousels/dependance/slide-0002.png",
      "/carrousels/dependance/slide-0003.png",
      "/carrousels/dependance/slide-0004.png",
      "/carrousels/dependance/slide-0005.png",
      "/carrousels/dependance/slide-0006.png",
    ],
  },
];

export default function CarouselsPage() {
  const router = useRouter();
  const [activeCarousel, setActiveCarousel] = useState<number | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const selected =
    activeCarousel !== null ? carousels[activeCarousel] : null;

  function openCarousel(index: number) {
    setActiveCarousel(index);
    setActiveSlide(0);
  }

  function closeCarousel() {
    setActiveCarousel(null);
    setActiveSlide(0);
  }

  function nextSlide() {
    if (!selected) return;
    setActiveSlide((prev) =>
      prev === selected.slides.length - 1 ? 0 : prev + 1
    );
  }

  function previousSlide() {
    if (!selected) return;
    setActiveSlide((prev) =>
      prev === 0 ? selected.slides.length - 1 : prev - 1
    );
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F4F1] text-black antialiased">
      <header className="fixed left-1/2 top-5 z-50 w-full max-w-[1200px] -translate-x-1/2 px-6">
        <div className="flex items-center justify-between rounded-full border border-black/10 bg-white/70 px-3 py-3 shadow-[0_20px_80px_rgba(0,0,0,0.08)] backdrop-blur-xl">
          <button
            onClick={() => router.push("/")}
            className="rounded-full bg-black px-5 py-3 text-xs font-black uppercase tracking-widest text-white transition hover:bg-[#FF4D9D]"
          >
            ← Back
          </button>

          <p className="text-xs font-black uppercase tracking-widest text-black/50">
            Carrousels
          </p>

          <a
            href="/reels"
            className="rounded-full bg-[#FF4D9D] px-5 py-3 text-xs font-black uppercase tracking-widest text-white transition hover:bg-black"
          >
            Reels
          </a>
        </div>
      </header>

      <section className="mx-auto grid min-h-screen max-w-[1200px] items-center gap-10 px-6 pb-20 pt-32 lg:grid-cols-[0.4fr_0.6fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-5 text-xs font-black uppercase tracking-[0.38em] text-[#FF4D9D]">
            Static design
          </p>

          <h1 className="text-6xl font-black uppercase leading-[0.85] tracking-[-0.07em] md:text-7xl">
            Carrousels.
          </h1>

          <p className="mt-6 max-w-sm text-black/55">
            Des systèmes visuels pensés pour captiver et structurer l’attention
            sur plusieurs slides.
          </p>
        </motion.div>

        <div className="flex snap-x snap-mandatory gap-8 overflow-x-auto pb-8">
          {carousels.map((item, index) => (
            <motion.button
              key={item.title}
              onClick={() => openCarousel(index)}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -8 }}
              transition={{ delay: index * 0.1 }}
              className="min-w-[300px] snap-center rounded-[2.5rem] bg-white p-4 text-left shadow-[0_30px_80px_rgba(0,0,0,0.08)] transition hover:shadow-[0_35px_100px_rgba(255,77,157,0.18)]"
            >
              <div className="overflow-hidden rounded-[2rem] bg-[#F8F4F1]">
                <img
                  src={item.cover}
                  alt={item.title}
                  className="aspect-square w-full rounded-[2rem] object-contain bg-[#F8F4F1]"
                />
              </div>

              <div className="mt-4">
                <h2 className="text-lg font-black uppercase">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-black/55">
                  {item.description}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 px-5 backdrop-blur-xl"
          >
            <button
              onClick={closeCarousel}
              className="absolute right-6 top-6 rounded-full bg-white px-5 py-3 text-xs font-black uppercase tracking-widest text-black transition hover:bg-[#FF4D9D] hover:text-white"
            >
              Close
            </button>

            <button
              onClick={previousSlide}
              className="absolute left-6 hidden h-14 w-14 place-items-center rounded-full bg-white text-2xl font-black text-black transition hover:bg-[#FF4D9D] hover:text-white md:grid"
            >
              ←
            </button>

            <motion.div
              key={activeSlide}
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -20 }}
              transition={{ duration: 0.25 }}
              className="w-full max-w-[620px]"
            >
              <img
                src={selected.slides[activeSlide]}
                alt={`${selected.title} slide ${activeSlide + 1}`}
                className="mx-auto aspect-square w-full rounded-[2rem] bg-white object-contain shadow-[0_40px_120px_rgba(0,0,0,0.35)]"
              />

              <div className="mt-5 flex items-center justify-between text-white">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.25em] text-white/50">
                    {selected.title}
                  </p>
                  <p className="mt-1 text-sm text-white/70">
                    Slide {activeSlide + 1} / {selected.slides.length}
                  </p>
                </div>

                <div className="flex gap-2">
                  {selected.slides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveSlide(index)}
                      className={`h-2.5 rounded-full transition ${
                        index === activeSlide
                          ? "w-8 bg-[#FF4D9D]"
                          : "w-2.5 bg-white/35"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            <button
              onClick={nextSlide}
              className="absolute right-6 hidden h-14 w-14 place-items-center rounded-full bg-white text-2xl font-black text-black transition hover:bg-[#FF4D9D] hover:text-white md:grid"
            >
              →
            </button>

            <div className="absolute bottom-6 flex gap-4 md:hidden">
              <button
                onClick={previousSlide}
                className="rounded-full bg-white px-6 py-3 font-black text-black"
              >
                ←
              </button>
              <button
                onClick={nextSlide}
                className="rounded-full bg-[#FF4D9D] px-6 py-3 font-black text-white"
              >
                →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
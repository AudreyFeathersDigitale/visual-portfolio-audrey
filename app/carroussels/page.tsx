"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

const carousels = [
  {
    cover: "/thumbnails/carrousel-01.jpg",
    title: "Growth Carousel",
    description: "Structure pensée pour maximiser la rétention.",
  },
  {
    cover: "/thumbnails/carrousel-02.jpg",
    title: "Brand System",
    description: "Système visuel cohérent multi-slides.",
  },
  {
    cover: "/thumbnails/carrousel-03.jpg",
    title: "Storytelling",
    description: "Narration progressive en carrousel.",
  },
];

export default function CarouselsPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-[#F8F4F1] text-black antialiased overflow-hidden">

      {/* HEADER */}
      <header className="fixed left-1/2 top-5 z-50 w-full max-w-[1200px] -translate-x-1/2 px-6">
        <div className="flex items-center justify-between rounded-full border border-black/10 bg-white/70 px-3 py-3 backdrop-blur-xl">

          <button
            onClick={() => router.push("/")}
            className="rounded-full bg-black px-5 py-3 text-xs font-black uppercase tracking-widest text-white hover:bg-[#FF4D9D]"
          >
            ← Back
          </button>

          <p className="text-xs font-black uppercase tracking-widest text-black/50">
            Carrousels
          </p>

          <a
            href="/reels"
            className="rounded-full bg-[#FF4D9D] px-5 py-3 text-xs font-black uppercase tracking-widest text-white hover:bg-black"
          >
            Reels
          </a>
        </div>
      </header>

      {/* CONTENT */}
      <section className="mx-auto grid min-h-screen max-w-[1200px] items-center gap-10 px-6 pt-32 pb-20 lg:grid-cols-[0.4fr_0.6fr]">

        {/* LEFT TEXT */}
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

        {/* CAROUSEL LIST */}
        <div className="flex gap-8 overflow-x-auto snap-x snap-mandatory pb-8">

          {carousels.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="min-w-[300px] snap-center rounded-[2.5rem] bg-white p-4 shadow-[0_30px_80px_rgba(0,0,0,0.08)]"
            >
              <div className="overflow-hidden rounded-[2rem]">
                <img
                  src={item.cover}
                  className="aspect-[4/5] w-full object-cover"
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
            </motion.div>
          ))}

        </div>
      </section>

    </main>
  );
}
"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

const reels = [
  {
    src: "/reels/reel-01.mp4",
    title: "SCROLL STOPPER",
    description: "Vidéo pensée pour capter l’attention.",
  },
  {
    src: "/reels/reel-02.mp4",
    title: "CONVERSION AD",
    description: "Vidéo pensée pour performer.",
  },
  {
    src: "/reels/reel-03.mp4",
    title: "EMOTIONAL STORY",
    description: "Gradient + reveal vidéo narratif.",
  },
    {
    src: "/reels/reel-04.mp4",
    title: "AI EDIT",
    description: "Montage court généré et rythmé pour le scroll.",
  },
];

export default function ReelsPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F4F1] text-black antialiased">

      {/* HEADER */}
      <header className="fixed left-1/2 top-5 z-50 w-full max-w-[1200px] -translate-x-1/2 px-6">
        <div className="flex items-center justify-between rounded-full border border-black/10 bg-white/70 px-3 py-3 shadow-[0_20px_80px_rgba(0,0,0,0.08)] backdrop-blur-xl">

          <button
            onClick={() => router.push("/")}
            className="rounded-full bg-black px-5 py-3 text-xs font-black uppercase tracking-widest text-white transition hover:bg-[#FF4D9D]"
          >
            ← Back
          </button>

          <p className="text-xs font-black uppercase tracking-widest text-black/50">
            Reels
          </p>

          <a
            href="/carrousels"
            className="rounded-full bg-[#FF4D9D] px-5 py-3 text-xs font-black uppercase tracking-widest text-white transition hover:bg-black"
          >
            Carrousels
          </a>
        </div>
      </header>

      {/* CONTENT */}
      <section className="mx-auto grid min-h-screen max-w-[1200px] items-center gap-10 px-6 pb-20 pt-32 lg:grid-cols-[0.4fr_0.6fr]">

        {/* LEFT TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-5 text-xs font-black uppercase tracking-[0.38em] text-[#FF4D9D]">
            Vertical content
          </p>

          <h1 className="text-6xl font-black uppercase leading-[0.85] tracking-[-0.07em] md:text-7xl">
            Reels mode.
          </h1>

          <p className="mt-6 max-w-sm text-black/55">
            Une expérience vidéo immersive pensée pour capter l’attention
            instantanément.
          </p>
        </motion.div>

        {/* REELS */}
        <div className="flex snap-x snap-mandatory gap-8 overflow-x-auto pb-8">

          {reels.map((reel, index) => (
            <motion.div
              key={index}
              layoutId={index === 0 ? "main-phone" : undefined}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 110,
                damping: 18,
                delay: index * 0.1,
              }}
              className="min-w-[320px] snap-center rounded-[3rem] bg-black p-3 shadow-[0_40px_120px_rgba(0,0,0,0.22)]"
            >
              <div className="relative aspect-[9/16] overflow-hidden rounded-[2.3rem] bg-black">

                <video
                  src={reel.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/20" />

                {/* TEXT */}
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <p className="mb-2 text-xs font-black uppercase tracking-[0.25em] text-white/55">
                    Reel {index + 1}
                  </p>

                  <h2 className="text-3xl font-black uppercase leading-none">
                    {reel.title}
                  </h2>

                  <p className="mt-3 text-sm text-white/70">
                    {reel.description}
                  </p>
                </div>

              </div>
            </motion.div>
          ))}

        </div>
      </section>

    </main>
  );
}
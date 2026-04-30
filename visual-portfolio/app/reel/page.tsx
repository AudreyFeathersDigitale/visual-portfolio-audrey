"use client";

const reels = [
  {
    src: "/reels/reel-01.mp4",
    title: "Brand Motion",
    description: "Création d’un reel dynamique pour capter l’attention.",
  },
  {
    src: "/reels/reel-02.mp4",
    title: "Social Ad",
    description: "Vidéo courte pensée pour la performance social media.",
  },
];

export default function ReelsPage() {
  return (
    <main className="h-screen w-full overflow-y-scroll snap-y snap-mandatory bg-black text-white">

      {/* HEADER */}
      <div className="fixed top-5 left-1/2 z-50 w-full max-w-[1200px] -translate-x-1/2 px-6">
        <div className="flex items-center justify-between rounded-full bg-black/40 px-4 py-3 backdrop-blur-xl">
          <a href="/" className="text-xs font-bold uppercase tracking-widest text-white/70">
            ← Back
          </a>

          <p className="text-xs font-bold uppercase tracking-widest text-white/60">
            Reels
          </p>

          <a href="/carrousels" className="text-xs font-bold uppercase tracking-widest text-white/70">
            Next →
          </a>
        </div>
      </div>

      {/* REELS */}
      {reels.map((reel, index) => (
        <section
          key={index}
          className="relative h-screen w-full snap-start flex items-center justify-center"
        >
          {/* VIDEO */}
          <video
            src={reel.src}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />

          {/* CONTENT */}
          <div className="relative z-10 flex h-full w-full max-w-[1200px] flex-col justify-end px-6 pb-16">

            <div className="max-w-md">
              <p className="mb-2 text-xs uppercase tracking-[0.3em] text-white/60">
                Reel {index + 1}
              </p>

              <h2 className="text-4xl font-black uppercase leading-none md:text-5xl">
                {reel.title}
              </h2>

              <p className="mt-4 text-white/70">
                {reel.description}
              </p>
            </div>

          </div>
        </section>
      ))}
    </main>
  );
}
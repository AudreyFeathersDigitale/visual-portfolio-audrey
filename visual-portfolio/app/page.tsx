"use client";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F4F1] text-[#111111] antialiased">
      <header className="fixed left-1/2 top-5 z-50 w-full max-w-[1200px] -translate-x-1/2 px-6">
        <div className="flex items-center justify-between rounded-full border border-black/10 bg-white/70 px-3 py-3 shadow-[0_20px_80px_rgba(0,0,0,0.08)] backdrop-blur-xl">
          <div className="rounded-full bg-black px-5 py-3 text-xs font-black uppercase tracking-[0.24em] text-white">
            Studio Feed
          </div>

          <nav className="hidden rounded-full bg-[#F3ECE8] p-1 text-xs font-black uppercase tracking-[0.16em] text-black/45 md:flex">
            <a href="#" className="rounded-full px-5 py-3 hover:bg-white hover:text-black">
              Réels
            </a>
            <a href="#" className="rounded-full px-5 py-3 hover:bg-white hover:text-black">
              Carrousels
            </a>
            <a href="#feed" className="rounded-full px-5 py-3 hover:bg-white hover:text-black">
              Feed
            </a>
          </nav>

          <a
            href="#contact"
            className="rounded-full bg-[#FF4D9D] px-5 py-3 text-xs font-black uppercase tracking-widest text-white transition hover:bg-black"
          >
            Contact
          </a>
        </div>
      </header>

      <section
        className="relative min-h-screen"
        onMouseMove={(e) => {
          const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
          const moveY = (e.clientY - window.innerHeight / 2) * 0.01;

          document.querySelectorAll(".parallax-card").forEach((card) => {
            const el = card as HTMLElement;
            const rotate = el.dataset.rotate || "0deg";
            el.style.transform = `translate(${moveX}px, ${moveY}px) rotate(${rotate})`;
          });
        }}
        onMouseLeave={() => {
          document.querySelectorAll(".parallax-card").forEach((card) => {
            const el = card as HTMLElement;
            const rotate = el.dataset.rotate || "0deg";
            el.style.transform = `translate(0px, 0px) rotate(${rotate})`;
          });
        }}
      >
        <div className="absolute right-[-10rem] top-20 h-[30rem] w-[30rem] rounded-full bg-[#FF4D9D]/20 blur-3xl" />
        <div className="absolute bottom-[-10rem] left-[-10rem] h-[30rem] w-[30rem] rounded-full bg-[#FFD6E8]/60 blur-3xl" />

        <div className="relative z-10 mx-auto grid min-h-screen w-full max-w-[1200px] items-center gap-12 px-6 pt-32 lg:grid-cols-[1fr_1fr]">
          <div>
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
          </div>

          <div className="relative mx-auto h-[600px] w-full max-w-[400px]">
            <div className="absolute left-1/2 top-1/2 h-[520px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-[3rem] border border-black/10 bg-black p-3 shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
              <div className="relative h-full overflow-hidden rounded-[2.2rem] bg-[#111]">
                <video
                  src="/reels/reel-01.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover opacity-90"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/20" />

                <div className="absolute bottom-8 left-6 right-6 text-white">
                  <p className="mb-2 text-xs font-black uppercase tracking-[0.25em] text-white/60">
                    Reel preview
                  </p>
                  <h2 className="text-3xl font-black uppercase leading-none">
                    Motion for scroll culture
                  </h2>
                </div>
              </div>
            </div>

            <div
              data-rotate="-8deg"
              className="parallax-card absolute left-[-10px] top-[90px] w-44 rotate-[-8deg] rounded-[2rem] bg-white p-3 shadow-xl transition duration-500 hover:-translate-y-4 hover:scale-105"
            >
              <img
                src="/thumbnails/carrousel-01.jpg"
                alt="Carousel preview"
                className="aspect-[4/5] rounded-[1.4rem] object-cover"
              />
              <p className="mt-3 text-xs font-black uppercase tracking-widest text-black/50">
                Carousel
              </p>
            </div>

            <div
              data-rotate="7deg"
              className="parallax-card absolute right-[-5px] top-[160px] w-48 rotate-[7deg] rounded-[2rem] bg-white p-3 shadow-xl transition duration-500 hover:-translate-y-4 hover:scale-105"
            >
              <img
                src="/thumbnails/carrousel-02.jpg"
                alt="Visual preview"
                className="aspect-[4/5] rounded-[1.4rem] object-cover"
              />
              <p className="mt-3 text-xs font-black uppercase tracking-widest text-black/50">
                Visual system
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="feed" className="mx-auto w-full max-w-[1200px] px-6 pb-24">
        <h2 className="mb-12 text-5xl font-black uppercase">
          Selected work
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-3xl bg-white p-4 shadow transition duration-500 hover:-translate-y-2 hover:shadow-xl">
            <video
              src="/reels/reel-01.mp4"
              muted
              loop
              playsInline
              onMouseEnter={(e) => e.currentTarget.play()}
              onMouseLeave={(e) => {
                e.currentTarget.pause();
                e.currentTarget.currentTime = 0;
              }}
              className="aspect-[4/5] w-full rounded-xl object-cover"
            />
            <p className="mt-3 font-bold">Brand Motion</p>
          </div>

          <div className="rounded-3xl bg-white p-4 shadow transition duration-500 hover:-translate-y-2 hover:shadow-xl">
            <img
              src="/thumbnails/carrousel-01.jpg"
              alt="Carousel"
              className="aspect-[4/5] w-full rounded-xl object-cover"
            />
            <p className="mt-3 font-bold">Carousel</p>
          </div>

          <div className="rounded-3xl bg-white p-4 shadow transition duration-500 hover:-translate-y-2 hover:shadow-xl">
            <video
              src="/reels/reel-02.mp4"
              muted
              loop
              playsInline
              onMouseEnter={(e) => e.currentTarget.play()}
              onMouseLeave={(e) => {
                e.currentTarget.pause();
                e.currentTarget.currentTime = 0;
              }}
              className="aspect-[4/5] w-full rounded-xl object-cover"
            />
            <p className="mt-3 font-bold">Social Ad</p>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto w-full max-w-[1200px] px-6 pb-20">
        <div className="rounded-[3rem] bg-white/70 p-10 shadow-sm transition duration-500 hover:shadow-xl">
          <h2 className="mb-6 text-4xl font-black uppercase">
            Let’s create
          </h2>

          <a
            href="mailto:contact@email.com"
            className="rounded-full bg-[#FF4D9D] px-6 py-3 text-sm font-bold text-white transition hover:bg-black"
          >
            contact@email.com
          </a>
        </div>
      </section>
    </main>
  );
}
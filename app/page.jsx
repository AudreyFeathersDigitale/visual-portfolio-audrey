"use client";

const projects = [
  {
    title: "Reel Brand Motion",
    type: "Réel",
    src: "/reels/reel-01.mp4",
  },
  {
    title: "Carrousel Éducatif",
    type: "Carrousel",
    src: "/thumbnails/carrousel-01.jpg",
  },
  {
    title: "Social Ad Visual",
    type: "Réel",
    src: "/reels/reel-02.mp4",
  },
  {
    title: "Storytelling Carousel",
    type: "Carrousel",
    src: "/thumbnails/carrousel-02.jpg",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B0B0B] text-[#F4F1EA]">
      <header className="fixed left-0 top-0 z-50 flex w-full items-center justify-between px-6 py-5 backdrop-blur-md md:px-10">
        <a href="/" className="text-sm font-black uppercase tracking-[0.3em]">
          Visuals
        </a>

        <nav className="hidden gap-8 text-sm uppercase tracking-widest text-white/60 md:flex">
          <a href="/reels" className="transition hover:text-[#FF4D2E]">
            Réels
          </a>
          <a href="/carrousels" className="transition hover:text-[#FF4D2E]">
            Carrousels
          </a>
          <a href="#contact" className="transition hover:text-[#FF4D2E]">
            Contact
          </a>
        </nav>
      </header>

      <section className="flex min-h-screen flex-col justify-end px-6 pb-16 pt-32 md:px-10">
        <p className="mb-6 text-sm font-bold uppercase tracking-[0.35em] text-[#FF4D2E]">
          Portfolio social-first
        </p>

        <h1 className="max-w-6xl text-6xl font-black uppercase leading-[0.85] tracking-tighter md:text-8xl lg:text-9xl">
          Visual systems for brands that scroll.
        </h1>

        <p className="mt-8 max-w-2xl text-lg text-white/60 md:text-xl">
          Réels, carrousels et contenus visuels pensés pour capter l’attention,
          renforcer une identité et donner envie d’interagir.
        </p>
      </section>

      <section className="px-6 pb-24 md:px-10">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-4xl font-black uppercase tracking-tight md:text-6xl">
            Feed
          </h2>

          <p className="hidden text-sm uppercase tracking-widest text-white/40 md:block">
            Mix / Réels / Carrousels
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-[#171717]"
              onMouseEnter={(e) => {
                const video = e.currentTarget.querySelector("video");
                if (video) video.play();
              }}
              onMouseLeave={(e) => {
                const video = e.currentTarget.querySelector("video");
                if (video) {
                  video.pause();
                  video.currentTime = 0;
                }
              }}
            >
              {project.type === "Réel" ? (
                <video
                  src={project.src}
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                />
              ) : (
                <img
                  src={project.src}
                  alt={project.title}
                  className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

              <div className="absolute bottom-5 left-5 right-5">
                <span className="mb-3 inline-block rounded-full bg-[#FF4D2E] px-3 py-1 text-xs font-black uppercase text-black">
                  {project.type}
                </span>

                <h3 className="text-2xl font-black uppercase leading-none">
                  {project.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="contact"
        className="border-t border-white/10 px-6 py-16 md:px-10"
      >
        <h2 className="mb-4 text-4xl font-black uppercase md:text-6xl">
          Let’s create.
        </h2>

        <a
          href="mailto:contact@email.com"
          className="text-lg text-[#FF4D2E] underline underline-offset-4"
        >
          contact@email.com
        </a>
      </section>
    </main>
  );
}
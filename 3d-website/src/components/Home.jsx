import Scene3D from "./Scene3D";

function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-white text-black">

      {/* 3D OBJECT - RIGHT SIDE */}
      <div className="pointer-events-none absolute right-[-5%] top-[10%] z-0 h-[80vh] w-[45vw]">
        <Scene3D />
      </div>

      {/* NAVBAR */}
      <nav className="relative z-20 flex h-24 items-center justify-between px-8 md:px-16">

        <div className="text-sm font-bold tracking-[0.3em]">
          SRIKANTH S.
        </div>

        <div className="hidden gap-10 text-sm md:flex">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

      </nav>

      {/* HERO CONTENT */}
      <section className="relative z-10 flex min-h-[calc(100vh-96px)] items-center px-8 md:px-16">

        {/* TEXT AREA */}
        <div className="w-full max-w-[55%]">

          <p className="mb-6 text-sm tracking-[0.5em] text-gray-400">
            HELLO, I'M
          </p>

          <h1 className="text-7xl font-bold leading-[0.85] tracking-[-0.06em] md:text-[110px]">
            SRIKANTH
            <br />
            <span className="text-gray-500">
              DEVELOPER
            </span>
          </h1>

          <p className="mt-8 max-w-lg text-gray-400">
            I create modern websites, mobile applications
            and interactive digital experiences.
          </p>

          <button className="mt-8 border border-black px-8 py-4 text-sm tracking-widest transition hover:bg-black hover:text-white">
            VIEW MY WORK
          </button>

        </div>

      </section>

    </main>
  );
}

export default Home;
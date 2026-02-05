import { useState } from "react";

const projects = [
  {
    title: "Portfolio Website",
    description: "Modern, responsive portfolio built with the MERN stack.",
    techStack: ["React", "Node.js", "Express", "MongoDB"],
    githubUrl: "#",
    liveUrl: "#",
    featured: true,
  },
  {
    title: "REST API Boilerplate",
    description: "Production-ready Express API starter with auth and testing.",
    techStack: ["Node.js", "Express", "MongoDB"],
    githubUrl: "#",
    liveUrl: "#",
    featured: false,
  },
];

function App() {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-black text-slate-200">
      {/* Background accents */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-0 h-72 w-72 rounded-full bg-sky-500/25 blur-3xl sm:-left-40 sm:h-80 sm:w-80" />
        <div className="absolute right-0 top-40 h-64 w-64 rounded-full bg-violet-500/25 blur-3xl sm:right-10 sm:h-72 sm:w-72" />
        <div className="absolute -bottom-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-emerald-500/20 blur-3xl sm:h-72 sm:w-72" />
      </div>
      {/* Navbar */}
      <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Brand */}
          <a
            href="#top"
            className="flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-100 shadow-sm shadow-slate-950/60"
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-tr from-sky-400 to-violet-500 text-[0.65rem] font-bold text-slate-950">
              Y
            </span>
            <span className="hidden sm:inline">YourName.dev</span>
            <span className="sm:hidden">YN.dev</span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-6 text-sm text-slate-300 sm:flex lg:gap-8 lg:text-[0.95rem]">
            <a
              href="#about"
              className="relative pb-1 transition hover:text-white"
            >
              <span>About</span>
              <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-sky-400 to-violet-500 transition-transform group-hover:scale-x-100" />
            </a>
            <a
              href="#projects"
              className="relative pb-1 transition hover:text-white"
            >
              Projects
            </a>
            <a
              href="#skills"
              className="relative pb-1 transition hover:text-white"
            >
              Skills
            </a>
            <a
              href="#contact"
              className="relative pb-1 transition hover:text-white"
            >
              Contact
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-sky-400 to-violet-500 px-4 py-1.5 text-xs font-medium text-slate-950 shadow-[0_12px_30px_rgba(56,189,248,0.35)] hover:shadow-[0_16px_40px_rgba(56,189,248,0.45)] lg:text-sm"
            >
              Let&apos;s talk
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/70 p-1.5 text-slate-200 shadow-sm shadow-slate-950/60 sm:hidden"
            onClick={() => setNavOpen((open) => !open)}
            aria-label="Toggle navigation"
          >
            <span className="sr-only">Toggle navigation</span>
            <div className="space-y-1">
              <span
                className={`block h-[2px] w-5 rounded-full bg-slate-200 transition-transform ${
                  navOpen ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[2px] w-5 rounded-full bg-slate-400 transition-opacity ${
                  navOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`block h-[2px] w-5 rounded-full bg-slate-200 transition-transform ${
                  navOpen ? "-translate-y-[5px] -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>

        {/* Mobile nav panel */}
        {navOpen && (
          <div className="border-t border-slate-800/80 bg-slate-950/95 px-4 pb-4 pt-2 text-sm text-slate-200 sm:hidden">
            <nav className="flex flex-col gap-2">
              <a
                href="#about"
                className="rounded-lg px-2 py-1.5 hover:bg-slate-900/90"
                onClick={() => setNavOpen(false)}
              >
                About
              </a>
              <a
                href="#projects"
                className="rounded-lg px-2 py-1.5 hover:bg-slate-900/90"
                onClick={() => setNavOpen(false)}
              >
                Projects
              </a>
              <a
                href="#skills"
                className="rounded-lg px-2 py-1.5 hover:bg-slate-900/90"
                onClick={() => setNavOpen(false)}
              >
                Skills
              </a>
              <a
                href="#contact"
                className="rounded-lg px-2 py-1.5 hover:bg-slate-900/90"
                onClick={() => setNavOpen(false)}
              >
                Contact
              </a>
              <a
                href="#contact"
                className="mt-2 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-sky-400 to-violet-500 px-4 py-1.5 text-xs font-medium text-slate-950 shadow-[0_12px_30px_rgba(56,189,248,0.35)]"
                onClick={() => setNavOpen(false)}
              >
                Let&apos;s talk
              </a>
            </nav>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 lg:px-8 lg:pb-16 lg:pt-16">
        {/* Hero */}
        <section className="flex items-center justify-center pb-10 pt-6 sm:pb-14 sm:pt-4 lg:pb-20 lg:pt-0">
          <div className="max-w-3xl">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-600/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
              Full‑Stack MERN Developer
            </p>
            <h1 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Building clean, performant
              <span className="block bg-gradient-to-r from-sky-400 to-violet-500 bg-clip-text text-transparent">
                web experiences.
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              I design and develop full‑stack applications with React, Node.js,
              Express, and MongoDB, focusing on clean architecture and great UX.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-sky-400 to-violet-500 px-5 py-2 text-sm font-medium text-slate-950 shadow-[0_18px_40px_rgba(56,189,248,0.30)] transition hover:shadow-[0_22px_55px_rgba(56,189,248,0.40)] sm:text-base"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-slate-600/80 px-5 py-2 text-sm font-medium text-slate-100 transition hover:border-slate-300 hover:bg-slate-900/70 sm:text-base"
              >
                Contact Me
              </a>
            </div>
            <div className="mt-4 text-xs text-slate-300 sm:text-sm">
              <span className="font-semibold text-slate-100">Tech:</span> React ·
              TypeScript · Node.js · Express · MongoDB · Docker
            </div>
            {/* Quick stats strip */}
            <div className="mt-6 grid gap-3 text-xs text-slate-200 sm:grid-cols-3 sm:text-sm">
              <div className="rounded-xl border border-slate-700/70 bg-slate-950/60 px-4 py-3 shadow-sm shadow-slate-950/60 backdrop-blur">
                <div className="text-[0.7rem] uppercase tracking-[0.16em] text-slate-400">
                  Experience
                </div>
                <div className="mt-1 text-base font-semibold sm:text-lg">
                  3+ years
                </div>
              </div>
              <div className="rounded-xl border border-slate-700/70 bg-slate-950/60 px-4 py-3 shadow-sm shadow-slate-950/60 backdrop-blur">
                <div className="text-[0.7rem] uppercase tracking-[0.16em] text-slate-400">
                  Projects
                </div>
                <div className="mt-1 text-base font-semibold sm:text-lg">
                  10+ shipped
                </div>
              </div>
              <div className="rounded-xl border border-slate-700/70 bg-slate-950/60 px-4 py-3 shadow-sm shadow-slate-950/60 backdrop-blur">
                <div className="text-[0.7rem] uppercase tracking-[0.16em] text-slate-400">
                  Focus
                </div>
                <div className="mt-1 text-base font-semibold sm:text-lg">
                  MERN · UI/UX
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          className="mt-6 border-t border-slate-700/70 pt-6 sm:mt-10 sm:pt-8"
        >
          <h2 className="text-lg font-semibold sm:text-xl">About</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            I&apos;m a developer who enjoys building end‑to‑end products—from
            designing REST APIs to crafting smooth front‑end experiences. I&apos;m
            comfortable owning features across the stack and shipping maintainable
            code.
          </p>
        </section>

        {/* Projects */}
        <section
          id="projects"
          className="mt-10 border-t border-slate-700/70 pt-6 sm:mt-12 sm:pt-8"
        >
          <h2 className="text-lg font-semibold sm:text-xl">Projects</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="relative flex flex-col rounded-2xl border border-slate-600/70 bg-slate-900/80 p-4 shadow-xl shadow-slate-950/60 backdrop-blur-sm transition hover:-translate-y-1 hover:border-sky-400/80 hover:shadow-sky-900/70"
              >
                {project.featured && (
                  <span className="absolute right-3 top-3 rounded-full border border-sky-400 bg-sky-500/15 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-sky-200">
                    Featured
                  </span>
                )}
                <h3 className="mb-1 text-base font-semibold text-slate-50 sm:text-lg">
                  {project.title}
                </h3>
                <p className="mb-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {project.description}
                </p>
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-slate-500/80 px-2 py-0.5 text-[0.7rem] text-slate-100"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex gap-4 text-xs font-medium text-slate-100 sm:text-sm">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-sky-300"
                  >
                    Code
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-sky-300"
                  >
                    Live
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section
          id="skills"
          className="mt-10 border-t border-slate-700/70 pt-6 sm:mt-12 sm:pt-8"
        >
          <h2 className="text-lg font-semibold sm:text-xl">Skills</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-slate-600/70 bg-slate-900/70 p-4">
              <h3 className="text-sm font-semibold text-slate-100 sm:text-base">
                Frontend
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                React, TypeScript, Vite, Tailwind CSS, CSS Modules
              </p>
            </div>
            <div className="rounded-xl border border-slate-600/70 bg-slate-900/70 p-4">
              <h3 className="text-sm font-semibold text-slate-100 sm:text-base">
                Backend
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                Node.js, Express, REST APIs, Authentication, Authorization
              </p>
            </div>
            <div className="rounded-xl border border-slate-600/70 bg-slate-900/70 p-4">
              <h3 className="text-sm font-semibold text-slate-100 sm:text-base">
                Database & DevOps
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                MongoDB, Mongoose, Docker, GitHub Actions, CI/CD
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="mt-10 border-t border-slate-700/70 pt-6 sm:mt-12 sm:pt-8"
        >
          <h2 className="text-lg font-semibold sm:text-xl">Contact</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Interested in working together or have a question? Drop a message and
            I&apos;ll get back to you.
          </p>
          <form
            className="mt-4 space-y-3 sm:mt-5 sm:space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              // TODO: wire up to /api/contact
              alert("Contact form submission will be wired to the backend.");
            }}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <label
                  htmlFor="name"
                  className="block text-xs font-medium text-slate-300 sm:text-sm"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full rounded-lg border border-slate-600 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 outline-none ring-sky-500/0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/60"
                />
              </div>
              <div className="space-y-1">
                <label
                  htmlFor="email"
                  className="block text-xs font-medium text-slate-300 sm:text-sm"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-lg border border-slate-600 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 outline-none ring-sky-500/0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/60"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label
                htmlFor="message"
                className="block text-xs font-medium text-slate-300 sm:text-sm"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                placeholder="Tell me about your project or opportunity..."
                required
                className="w-full resize-none rounded-lg border border-slate-600 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 outline-none ring-sky-500/0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/60"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-sky-400 to-violet-500 px-6 py-2.5 text-sm font-medium text-slate-950 shadow-[0_18px_40px_rgba(56,189,248,0.30)] transition hover:shadow-[0_22px_55px_rgba(56,189,248,0.40)] sm:text-base"
            >
              Send Message
            </button>
          </form>
        </section>
      </main>

      <footer className="border-t border-slate-700/70 px-4 py-4 text-center text-xs text-slate-400 sm:px-6 sm:text-sm">
        © {new Date().getFullYear()} Your Name. All rights reserved.
      </footer>
    </div>
  );
}

export default App;

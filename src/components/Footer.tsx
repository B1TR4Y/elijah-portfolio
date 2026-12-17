
function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-800 bg-slate-950 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 md:flex-row">

        {/* Logo / Name */}
        <div className="text-center md:text-left">
          <h2 className="text-lg font-bold text-white">
            Elijah<span className="text-cyan-400">.</span>
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Software Developer
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex flex-wrap justify-center gap-5 text-sm text-slate-400">
          <a href="#home" className="transition hover:text-cyan-400">
            Home
          </a>
          <a href="#about" className="transition hover:text-cyan-400">
            About
          </a>
          <a href="#projects" className="transition hover:text-cyan-400">
            Projects
          </a>
          <a href="#contact" className="transition hover:text-cyan-400">
            Contact
          </a>
        </nav>

        {/* Back to Top */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 transition hover:border-cyan-400 hover:text-cyan-400"
        >
          Back to Top ↑
        </button>
      </div>

      {/* Copyright */}
      <div className="mx-auto mt-8 max-w-6xl border-t border-slate-800 pt-5 text-center">
        <p className="text-xs text-slate-500">
          © {currentYear} Elijah. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer

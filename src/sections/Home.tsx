
const Home = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-20"
    >
      {/* Background decoration */}
      <div className="absolute right-0 top-1/4 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 md:grid-cols-2">

        {/* Introduction */}
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Hello, I'm Elijah
          </p>

          <h1 className="text-5xl font-bold leading-tight text-white md:text-7xl">
            Software
            <span className="block text-cyan-400">
              Developer.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
            I build practical applications and explore
            modern technologies to create reliable,
            user-friendly digital solutions.
          </p>

          <p className="mt-4 text-sm text-slate-500">
            Currently expanding my frontend skills with React
            while working with C#, ASP.NET Core, and SQL Server.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              View My Projects
            </a>

            <a
              href="#contact"
              className="rounded-lg border border-slate-700 px-6 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Developer introduction card */}
        <div className="flex justify-center">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-cyan-500/5">

            <div className="mb-6 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
              <span className="ml-2 text-xs text-slate-500">
                developer.ts
              </span>
            </div>

            <div className="space-y-4 font-mono text-sm">
              <p className="text-purple-400">
                const developer = {'{'}
              </p>

              <p className="pl-6 text-slate-300">
                name: <span className="text-green-400">'Elijah Serdan'</span>,
              </p>

              <p className="pl-6 text-slate-300">
                role: <span className="text-green-400">'Software Developer'</span>,
              </p>

              <p className="pl-6 text-slate-300">
                backend: <span className="text-green-400">'C# / ASP.NET Core'</span>,
              </p>

              <p className="pl-6 text-slate-300">
                database: <span className="text-green-400">'SQL Server'</span>,
              </p>

              <p className="pl-6 text-slate-300">
                frontend: <span className="text-green-400">'React / TypeScript'</span>,
              </p>

              <p className="text-purple-400">{'}'}</p>
            </div>

            <div className="mt-8 border-t border-white/10 pt-5">
              <p className="text-xs text-slate-500">
                STATUS
              </p>
              <p className="mt-2 text-sm text-cyan-400">
                ● Learning, building, and improving.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

export default Home

function About() {
  return (
    <section id="about" className="bg-slate-900 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">
          About Me
        </p>

        <h2 className="mb-8 text-3xl font-bold text-white md:text-4xl">
          Getting to know me
        </h2>

        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="leading-8 text-slate-300">
              I'm a programmer interested in building practical software
              solutions that solve real-world problems. I enjoy working with
              backend technologies, databases, and application development.
            </p>

            <p className="mt-5 leading-8 text-slate-300">
              My experience includes working with C#, ASP.NET Core, SQL Server,
              and VB.NET. I'm also expanding my frontend development skills
              using React and TypeScript.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-700 bg-slate-950 p-6">
            <h3 className="mb-5 text-xl font-semibold text-white">
              Quick Information
            </h3>

            <div className="space-y-4 text-slate-300">
              <p><span className="text-cyan-400">Name:</span> Elijah Serdan</p>
              <p><span className="text-cyan-400">Role:</span> IT Programmer</p>
              <p><span className="text-cyan-400">Backend:</span> C# / ASP.NET Core</p>
              <p><span className="text-cyan-400">Database:</span> SQL Server</p>
              <p><span className="text-cyan-400">Frontend:</span> React / TypeScript</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
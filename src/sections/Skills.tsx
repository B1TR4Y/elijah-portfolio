
const skillGroups = [
  {
    title: 'Backend Development',
    skills: ['C#', 'ASP.NET Core', 'ASP.NET Web API', 'VB.NET'],
  },
  {
    title: 'Frontend Development',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    title: 'Database',
    skills: ['SQL Server', 'MySQL', 'Microsoft Access'],
  },
  {
    title: 'Tools & Technologies',
    skills: ['Visual Studio', 'VS Code', 'Git', 'GitHub'],
  },
]

function Skills() {
  return (
    <section id="skills" className="bg-slate-950 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">
          My Skills
        </p>

        <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
          Technologies I Work With
        </h2>

        <p className="mb-12 max-w-2xl leading-7 text-slate-400">
          Here are some of the programming languages, frameworks, databases,
          and tools I use or am currently learning.
        </p>

        <div className="grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-cyan-400/50"
            >
              <h3 className="mb-5 text-xl font-semibold text-white">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills

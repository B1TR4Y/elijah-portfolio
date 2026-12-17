
const projects = [
  {
    title: 'Inventory Management System',
    Position: 'Programmer',
    description:
      'A web-based inventory application designed to manage products, categories, suppliers, users, and stock movements.',
    technologies: ['C#', 'ASP.NET Core', '.NET 10', 'SQL Server'],
    status: 'In Progress',
  },
    {
    title: 'JLC-FEFO Tracker',
    Position: 'Tester',
    description:
      'A web-based inventory application designed to manage products, categories, suppliers, users, and stock movements.',
    technologies: ['VB.Net','SQL Server','Crystal Reports', 'Windows Forms'],
    status: 'Still on Progress',
  },
  {
    title: 'PeraTracker',
    Position: 'Programmer',
    description:
      'A personal budget tracking application designed to manage income, expenses, and financial records.',
    technologies: ['C#', 'ASP.NET Web API', 'React', 'MySQL'],
    status: 'Development',
  },
  {
    title: 'CLI-COA2026',
    Position: 'Programmer',
    description:
      'A Windows desktop application for handling laboratory-related records and generating reports.',
    technologies: ['VB.NET', 'Windows Forms', 'MS Access', 'Crystal Reports'],
    status: 'Existing Application',
  },
]

function Projects() {
  return (
    <section id="projects" className="bg-slate-900 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">
          My Work
        </p>

        <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
          Featured Projects
        </h2>

        <p className="mb-12 max-w-2xl leading-7 text-slate-400">
          A collection of applications I've worked on using different
          programming languages, frameworks, and technologies.
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="flex flex-col rounded-2xl border border-slate-800 bg-slate-950 p-6 transition hover:-translate-y-1 hover:border-cyan-400/50"
            >
              <div className="mb-5 flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-cyan-400">
                  {project.status}
                </span>

                <span className="text-slate-500">Project</span>
              </div>

          <h3 className="mb-2 text-xl font-bold text-white">
  {project.title}
</h3>

<p className="mb-4 text-sm font-medium text-cyan-400">
  Role: {project.Position}
</p>

              <p className="mb-6 flex-1 leading-7 text-slate-400">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md bg-slate-800 px-3 py-1.5 text-xs text-slate-300"
                  >
                    {technology}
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

export default Projects


const experiences = [
  {
    role: 'IT Programmer',
    company: 'Current Company',
    period: 'Present',
    description: [
      'Developing and maintaining business applications.',
      'Working with programming languages, databases, and application support.',
      'Troubleshooting technical issues and improving existing systems.',
    ],
    technologies: ['C#', 'VB.NET', 'SQL Server', 'ASP.NET'],
  },
  {
    role: 'Data Engineer Intern',
    company: 'Internship Experience',
    period: 'Previous',
    description: [
      'Worked with Altova and Microsoft Excel for data-related tasks.',
      'Assisted in processing and organizing data.',
      'Worked with structured data and business documents.',
    ],
    technologies: ['Altova', 'Microsoft Excel'],
  },
]

function Experience() {
  return (
    <section id="experience" className="bg-slate-950 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">
          Career Journey
        </p>

        <h2 className="mb-12 text-3xl font-bold text-white md:text-4xl">
          Work Experience
        </h2>

        <div className="space-y-8">
          {experiences.map((experience) => (
            <div
              key={experience.role}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-6 md:p-8"
            >
              <div className="mb-5 flex flex-col justify-between gap-2 md:flex-row">
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {experience.role}
                  </h3>
                  <p className="mt-1 text-cyan-400">
                    {experience.company}
                  </p>
                </div>

                <span className="text-sm text-slate-400">
                  {experience.period}
                </span>
              </div>

              <ul className="mb-6 list-disc space-y-2 pl-5 text-slate-400">
                {experience.description.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {experience.technologies.map((technology) => (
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

export default Experience

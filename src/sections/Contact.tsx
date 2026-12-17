
import { Mail } from 'lucide-react'

function Contact() {
  return (
    <section id="contact" className="bg-slate-900 px-6 py-24">
      <div className="mx-auto max-w-4xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">
          Get In Touch
        </p>

        <h2 className="mb-5 text-3xl font-bold text-white md:text-4xl">
          Let's Work Together
        </h2>

        <p className="mx-auto mb-10 max-w-2xl leading-7 text-slate-400">
          I'm always open to discussing new opportunities, collaborating on
          projects, or connecting with fellow developers. Feel free to reach out!
        </p>

        <a
          href="mailto:elijah.serdan09@gmail.com?subject=Portfolio%20Inquiry"
          className="inline-flex items-center gap-3 rounded-lg bg-cyan-500 px-7 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          <Mail size={20} />
          Contact Me
        </a>

        <div className="mt-10 flex justify-center gap-5">

          {/* GitHub */}
          <a
            href="https://github.com/B1TR4Y"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-full border border-slate-700 p-4 text-slate-400 transition hover:border-cyan-400 hover:text-cyan-400"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.091-.646.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.56 9.56 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.748-1.026 2.748-1.026.546 1.378.203 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.944.359.31.678.921.678 1.856 0 1.34-.012 2.421-.012 2.75 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
            </svg>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/elijah-serdan-2ab7431b6/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-full border border-slate-700 p-4 text-slate-400 transition hover:border-cyan-400 hover:text-cyan-400"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8 10H5.5V18H8V10ZM6.75 6A1.25 1.25 0 1 0 6.75 8.5A1.25 1.25 0 0 0 6.75 6ZM18.5 13.5C18.5 11.4 17.4 10 15.4 10C14.3 10 13.5 10.6 13.2 11.2V10H10.7V18H13.2V13.8C13.2 12.7 13.5 11.7 14.6 11.7C15.7 11.7 16 12.7 16 13.8V18H18.5V13.5Z" />
            </svg>
          </a>

          {/* Gmail */}
          <a
            href="mailto:your-email@gmail.com?subject=Portfolio%20Inquiry"
            aria-label="Gmail"
            className="rounded-full border border-slate-700 p-4 text-slate-400 transition hover:border-cyan-400 hover:text-cyan-400"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 6L12 13L21 6" />
              <rect x="3" y="5" width="18" height="14" rx="2" />
            </svg>
          </a>

        </div>
      </div>
    </section>
  )
}

export default Contact

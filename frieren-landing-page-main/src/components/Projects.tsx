import { ArrowUpRight, Github } from "lucide-react";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="relative z-10 px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.24em] text-[#ff4d4d]">Projects</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-white sm:text-5xl">
              Showcase project dengan data yang mudah diganti.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-[#c8c2ba]">
            Tambahkan project di <code className="rounded bg-white/10 px-1.5 py-1 text-[#aef7ff]">src/data/projects.ts</code>,
            lalu halaman akan ikut berubah otomatis.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.title} className="group overflow-hidden rounded border border-white/10 bg-white/[0.045] backdrop-blur transition hover:-translate-y-1 hover:border-[#ffb35c]/35 hover:bg-white/[0.07]">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-62 transition duration-500 group-hover:scale-105 group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050509] via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded bg-black/45 px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-[#ffb35c] ring-1 ring-white/10">
                  {project.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-2xl font-black text-white">{project.title}</h3>
                <p className="mt-3 min-h-28 text-sm leading-7 text-[#c8c2ba]">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="rounded border border-white/10 px-2.5 py-1 text-xs font-semibold text-[#f5f1ea]">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={project.demoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded bg-[#f5f1ea] px-4 py-2.5 text-sm font-black text-[#050509] transition hover:bg-[#aef7ff]">
                    Demo <ArrowUpRight size={15} />
                  </a>
                  <a href={project.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded border border-white/10 px-4 py-2.5 text-sm font-black text-white transition hover:bg-white/10">
                    <Github size={15} /> Repo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

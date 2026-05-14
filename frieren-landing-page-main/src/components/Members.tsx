import { Github, Instagram, Linkedin } from "lucide-react";
import { members } from "../data/members";

export default function Members() {
  return (
    <section id="members" className="relative z-10 px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.24em] text-[#ffb35c]">Members</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-white sm:text-5xl">
              Operator squad dengan role yang siap dibagi.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-[#c8c2ba]">
            Edit profil di <code className="rounded bg-white/10 px-1.5 py-1 text-[#aef7ff]">src/data/members.ts</code>.
            Tiap anggota cukup mengubah data sendiri tanpa menyentuh komponen.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => (
            <article key={member.name} className="group overflow-hidden rounded border border-white/10 bg-white/[0.045] backdrop-blur transition hover:-translate-y-1 hover:border-[#22d3ee]/35 hover:bg-white/[0.07]">
              <div className="relative min-h-64 overflow-hidden">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050509] via-[#050509]/45 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="w-fit rounded bg-[#22d3ee]/10 px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-[#aef7ff] ring-1 ring-[#22d3ee]/20">
                    {member.role}
                  </p>
                  <h3 className="mt-3 text-2xl font-black text-white">{member.name}</h3>
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm leading-7 text-[#c8c2ba]">{member.bio}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {member.skills.map((skill) => (
                    <span key={skill} className="rounded border border-white/10 px-2.5 py-1 text-xs font-semibold text-[#f5f1ea]">
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex gap-2">
                  <a aria-label={`${member.name} GitHub`} href={member.github} target="_blank" rel="noreferrer" className="grid size-10 place-items-center rounded border border-white/10 text-[#f5f1ea] transition hover:border-white/30 hover:bg-white/10">
                    <Github size={17} />
                  </a>
                  <a aria-label={`${member.name} Instagram`} href={member.instagram} target="_blank" rel="noreferrer" className="grid size-10 place-items-center rounded border border-white/10 text-[#f5f1ea] transition hover:border-[#ff4d4d]/45 hover:bg-[#dc2626]/15">
                    <Instagram size={17} />
                  </a>
                  <a aria-label={`${member.name} LinkedIn`} href={member.linkedin} target="_blank" rel="noreferrer" className="grid size-10 place-items-center rounded border border-white/10 text-[#f5f1ea] transition hover:border-[#22d3ee]/45 hover:bg-[#22d3ee]/10">
                    <Linkedin size={17} />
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

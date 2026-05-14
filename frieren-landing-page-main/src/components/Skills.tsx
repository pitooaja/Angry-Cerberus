import { Code2, Database, GitBranch, Palette, Rocket, Shield } from "lucide-react";

const skills = [
  { name: "React", icon: Code2 },
  { name: "TypeScript", icon: Shield },
  { name: "Tailwind CSS", icon: Palette },
  { name: "Vite", icon: Rocket },
  { name: "GitHub Flow", icon: GitBranch },
  { name: "Data Driven UI", icon: Database },
];

export default function Skills() {
  return (
    <section id="skills" className="relative z-10 px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl rounded border border-white/10 bg-[linear-gradient(135deg,rgba(220,38,38,0.13),rgba(255,179,92,0.08),rgba(34,211,238,0.07))] p-6 backdrop-blur md:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.24em] text-[#aef7ff]">Skills / Tech Stack</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-white sm:text-5xl">
              Stack ringan untuk sprint portfolio yang cepat.
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => {
              const Icon = skill.icon;

              return (
                <div key={skill.name} className="flex items-center gap-3 rounded border border-white/10 bg-black/25 p-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded bg-white/10 text-[#ffb35c]">
                    <Icon size={18} />
                  </span>
                  <p className="font-black text-white">{skill.name}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

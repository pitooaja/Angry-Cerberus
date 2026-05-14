import { Brain, Flame, ShieldCheck } from "lucide-react";

const values = [
  {
    icon: ShieldCheck,
    title: "Guard the main branch",
    text: "Semua perubahan masuk lewat branch fitur, pull request, dan review singkat sebelum merge.",
  },
  {
    icon: Brain,
    title: "Data first",
    text: "Profil anggota dan project ada di file data terpisah agar kontribusi konten tidak menyentuh layout.",
  },
  {
    icon: Flame,
    title: "Premium impact",
    text: "Visual gelap, tegas, dan futuristik dengan detail glow yang terukur untuk portfolio modern.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative z-10 px-5 py-20 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.24em] text-[#22d3ee]">About Team</p>
          <h2 className="mt-3 text-3xl font-black leading-tight text-white sm:text-5xl">
            Satu arena kerja untuk desain, kode, data, dan deployment.
          </h2>
        </div>
        <p className="text-sm leading-7 text-[#c8c2ba] sm:text-base">
          Angry Cerberus adalah konsep portfolio grup yang dibangun agar mudah dibagi tugas:
          anggota bisa mengedit data masing-masing, developer bisa fokus ke komponen, dan reviewer
          bisa membaca pull request dengan perubahan kecil yang jelas.
        </p>
      </div>

      <div className="mx-auto mt-10 grid max-w-7xl gap-4 md:grid-cols-3">
        {values.map((item) => {
          const Icon = item.icon;

          return (
            <article key={item.title} className="rounded border border-white/10 bg-white/[0.045] p-5 backdrop-blur transition hover:border-[#ffb35c]/35 hover:bg-white/[0.07]">
              <span className="grid size-11 place-items-center rounded bg-[#dc2626]/15 text-[#ffb35c] ring-1 ring-[#ff4d4d]/25">
                <Icon size={20} />
              </span>
              <h3 className="mt-5 text-xl font-black text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#c8c2ba]">{item.text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

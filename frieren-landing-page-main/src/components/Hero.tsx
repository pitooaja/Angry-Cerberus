import { motion } from "framer-motion";
import { ArrowUpRight, Github, Orbit, Shield } from "lucide-react";
import MagicScene from "./MagicScene";

const stats = [
  { label: "Members", value: "10" },
  { label: "Projects", value: "03" },
  { label: "Stack", value: "12+" },
];

export default function Hero() {
  return (
    <section id="home" className="relative z-10 min-h-screen overflow-hidden px-5 pb-12 pt-28 lg:px-8">
      <div className="absolute inset-0">
        <div className="scene-drift absolute inset-0 scale-105 bg-[url('/background.jpeg')] bg-cover bg-center opacity-38" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#050509_0%,rgba(5,5,9,0.84)_44%,rgba(5,5,9,0.42)_72%,#050509_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,9,0.12)_0%,#050509_94%)]" />
      </div>

      <div className="floating-shard left-[7%] top-[34%] h-20 w-14 rotate-12" />
      <div className="floating-shard right-[10%] top-[24%] h-12 w-28 -rotate-6 [animation-delay:1.1s]" />
      <div className="floating-shard bottom-[16%] right-[28%] h-16 w-16 rotate-45 [animation-delay:0.55s]" />

      <div className="relative mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <div>
          <motion.p
            className="mb-5 inline-flex items-center gap-2 rounded border border-[#22d3ee]/25 bg-[#071014]/65 px-3 py-2 text-xs font-bold uppercase tracking-[0.22em] text-[#aef7ff] backdrop-blur"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Orbit size={14} /> Anti-Gravity Portfolio Unit
          </motion.p>

          <motion.h1
            className="max-w-5xl text-5xl font-black leading-[0.96] text-white sm:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
          >
            Angry Cerberus
            <span className="block text-[#ffb35c]">builds beyond gravity.</span>
          </motion.h1>

          <motion.p
            className="mt-6 max-w-2xl text-base leading-8 text-[#d8d1c8] sm:text-lg"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
          >
            Website portfolio grup dengan dark premium UI, aksen crimson dan ember, detail cyan futuristik,
            serta struktur data yang siap dikerjakan ramai-ramai lewat GitHub.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24 }}
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded bg-[#dc2626] px-5 py-3 text-sm font-black text-white transition hover:bg-[#ff4d4d]"
            >
              Explore Projects <ArrowUpRight size={16} />
            </a>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded border border-white/15 bg-black/25 px-5 py-3 text-sm font-black text-white backdrop-blur transition hover:bg-white/10"
            >
              <Github size={16} /> GitHub Flow
            </a>
          </motion.div>
        </div>

        <motion.div
          className="anti-gravity-card relative min-h-[440px] overflow-hidden rounded border border-white/10 bg-[#0d0d12]/58 shadow-[0_30px_120px_rgba(220,38,38,0.16)] backdrop-blur"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.14, duration: 0.7 }}
        >
          <div className="absolute inset-0 bg-[url('/Frierenfoto.jpeg')] bg-cover bg-center opacity-18" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,13,18,0.08),rgba(5,5,9,0.92))]" />
          <MagicScene />
          <div className="absolute left-6 right-6 top-6 flex items-center justify-between border-b border-white/10 pb-4">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-[#aef7ff]">Frieren Magic Field</span>
            <Shield className="text-[#ffb35c]" size={20} />
          </div>
          <div className="absolute bottom-6 left-6 right-6">
            <div className="grid gap-3 sm:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded border border-white/10 bg-black/35 p-4 backdrop-blur">
                  <p className="text-3xl font-black text-white">{stat.value}</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-[#c8c2ba]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

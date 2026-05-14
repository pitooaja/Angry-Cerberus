import { Github, Mail, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="relative z-10 px-5 py-20 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 border-t border-white/10 pt-10 md:flex-row md:items-center">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.24em] text-[#22d3ee]">Contact</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-black leading-tight text-white sm:text-5xl">
            Siap jadi markas portfolio dan kolaborasi project berikutnya.
          </h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href="mailto:hello@angrycerberus.dev" className="inline-flex items-center gap-2 rounded bg-[#f5f1ea] px-5 py-3 text-sm font-black text-[#050509] transition hover:bg-[#aef7ff]">
            <Mail size={16} /> Email
          </a>
          <a href="https://github.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded border border-white/15 px-5 py-3 text-sm font-black text-white transition hover:bg-white/10">
            <Github size={16} /> GitHub
          </a>
          <a href="https://instagram.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded border border-[#ff4d4d]/25 px-5 py-3 text-sm font-black text-white transition hover:bg-[#dc2626]/15">
            <MessageCircle size={16} /> Social
          </a>
        </div>
      </div>
    </section>
  );
}

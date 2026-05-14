export type Project = {
  title: string;
  description: string;
  techStack: string[];
  image: string;
  demoUrl: string;
  repoUrl: string;
  category: string;
};

export const projects: Project[] = [
  {
    title: "Cerberus Command Deck",
    description:
      "Dashboard portfolio grup dengan nuansa dark premium, orbit visual, dan komponen yang mudah dikembangkan anggota.",
    techStack: ["React", "TypeScript", "Tailwind CSS"],
    image: "/background.jpeg",
    demoUrl: "https://example.com",
    repoUrl: "https://github.com/",
    category: "Frontend",
  },
  {
    title: "Anti-Gravity Motion Kit",
    description:
      "Eksperimen komponen motion untuk kartu, floating shard, dan glowing interface yang tetap ringan di browser.",
    techStack: ["Framer Motion", "CSS Animation", "Vite"],
    image: "/Frierenfoto.jpeg",
    demoUrl: "https://example.com",
    repoUrl: "https://github.com/",
    category: "Motion UI",
  },
  {
    title: "Ember Archive",
    description:
      "Katalog project dan profil anggota berbasis data terpisah, cocok untuk workflow GitHub dengan pull request kecil.",
    techStack: ["TypeScript Data", "GitHub Flow", "Vercel"],
    image: "/image10.jpeg",
    demoUrl: "https://example.com",
    repoUrl: "https://github.com/",
    category: "Collaboration",
  },
];

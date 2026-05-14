const shards = [
  "left-[17%] top-[20%] h-20 w-10 -rotate-12 [animation-delay:0.1s]",
  "right-[15%] top-[18%] h-24 w-12 rotate-[22deg] [animation-delay:0.7s]",
  "left-[12%] bottom-[24%] h-16 w-8 rotate-[28deg] [animation-delay:1.2s]",
  "right-[22%] bottom-[20%] h-14 w-7 -rotate-[18deg] [animation-delay:1.7s]",
  "left-[43%] top-[12%] h-12 w-6 rotate-[8deg] [animation-delay:2.1s]",
];

const sparks = [
  "left-[28%] top-[34%] size-1.5 [animation-delay:0s]",
  "left-[62%] top-[31%] size-2 [animation-delay:0.6s]",
  "left-[70%] top-[58%] size-1.5 [animation-delay:1.1s]",
  "left-[35%] top-[68%] size-2 [animation-delay:1.7s]",
  "left-[50%] top-[22%] size-1 [animation-delay:2.2s]",
  "left-[20%] top-[55%] size-1.5 [animation-delay:2.8s]",
];

export default function MagicScene() {
  return (
    <div className="magic-scene absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.18),transparent_34%),radial-gradient(circle_at_62%_55%,rgba(255,179,92,0.18),transparent_28%)]" />
      <div className="magic-stage absolute left-1/2 top-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 sm:h-[390px] sm:w-[390px]">
        <div className="magic-orbit magic-orbit-a absolute inset-3 rounded-full border border-[#22d3ee]/25" />
        <div className="magic-orbit magic-orbit-b absolute inset-12 rounded-full border border-[#ffb35c]/25" />
        <div className="magic-orbit magic-orbit-c absolute inset-24 rounded-full border border-[#ff4d4d]/20" />

        <div className="magic-core absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full">
          <div className="absolute inset-5 rounded-full bg-[#f5f1ea] shadow-[0_0_34px_rgba(245,241,234,0.55)]" />
          <div className="absolute inset-0 rounded-full border border-[#aef7ff]/60" />
          <div className="absolute left-1/2 top-1/2 h-44 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#22d3ee]/20 blur-sm" />
          <div className="absolute left-1/2 top-1/2 h-3 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffb35c]/20 blur-sm" />
        </div>

        {shards.map((className) => (
          <span key={className} className={`magic-crystal absolute ${className}`} />
        ))}

        {sparks.map((className) => (
          <span key={className} className={`magic-spark absolute rounded-full bg-[#aef7ff] ${className}`} />
        ))}
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#050509] to-transparent" />
    </div>
  );
}

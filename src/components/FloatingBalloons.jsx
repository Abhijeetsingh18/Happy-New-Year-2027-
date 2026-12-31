export function FloatingBalloons() {
  const balloons = [
    {
      left: '4%',
      top: '18%',
      color: 'from-fuchsia-400 via-pink-500 to-purple-700',
      glow: 'shadow-[0_0_32px_rgba(236,72,153,0.45)]',
      size: 'h-16 w-12 md:h-20 md:w-16',
      anim: 'animate-float-slow',
    },
    {
      right: '5%',
      top: '22%',
      color: 'from-amber-200 via-yellow-400 to-orange-500',
      glow: 'shadow-[0_0_34px_rgba(250,204,21,0.42)]',
      size: 'h-14 w-11 md:h-18 md:w-14',
      anim: 'animate-float-alt',
    },
    {
      left: '9%',
      top: '68%',
      color: 'from-cyan-300 via-sky-400 to-blue-700',
      glow: 'shadow-[0_0_30px_rgba(34,211,238,0.4)]',
      size: 'hidden sm:block h-14 w-11',
      anim: 'animate-float-alt',
    },
    {
      right: '9%',
      top: '72%',
      color: 'from-violet-300 via-purple-500 to-indigo-700',
      glow: 'shadow-[0_0_30px_rgba(168,85,247,0.45)]',
      size: 'hidden md:block h-16 w-12',
      anim: 'animate-float-slow',
    },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {balloons.map((b, idx) => (
        <div
          key={idx}
          className={`absolute ${b.anim} opacity-80`}
          style={{ left: b.left, right: b.right, top: b.top }}
        >
          <div className="relative flex flex-col items-center">
            <div
              className={`rounded-full bg-gradient-to-br ${b.color} ${b.glow} ${b.size} relative`}
            >
              <div className="absolute left-2.5 top-2.5 h-3.5 w-2 rounded-full bg-white/45 blur-[1px] -rotate-12" />
            </div>
            <div className="h-1.5 w-2 rounded-b-sm bg-white/40" />
            <div className="h-16 w-[1.5px] bg-gradient-to-b from-white/45 to-transparent" />
          </div>
        </div>
      ))}
    </div>
  );
}

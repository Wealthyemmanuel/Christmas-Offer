interface SnowParticle {
  id: number;
  left: string;
  size: string;
  duration: string;
  delay: string;
}

const PARTICLES: SnowParticle[] = [
  { id: 1, left: '4%', size: '4px', duration: '14s', delay: '0s' },
  { id: 2, left: '11%', size: '3px', duration: '18s', delay: '-4s' },
  { id: 3, left: '19%', size: '5px', duration: '15s', delay: '-9s' },
  { id: 4, left: '27%', size: '3px', duration: '21s', delay: '-2s' },
  { id: 5, left: '34%', size: '4px', duration: '16s', delay: '-11s' },
  { id: 6, left: '42%', size: '3px', duration: '19s', delay: '-6s' },
  { id: 7, left: '51%', size: '5px', duration: '14s', delay: '-13s' },
  { id: 8, left: '59%', size: '3px', duration: '20s', delay: '-3s' },
  { id: 9, left: '67%', size: '4px', duration: '17s', delay: '-8s' },
  { id: 10, left: '74%', size: '3px', duration: '22s', delay: '-5s' },
  { id: 11, left: '82%', size: '5px', duration: '15s', delay: '-10s' },
  { id: 12, left: '90%', size: '4px', duration: '18s', delay: '-1s' },
  { id: 13, left: '96%', size: '3px', duration: '16s', delay: '-7s' },
];

export function SnowfallOverlay() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {PARTICLES.map((particle) => (
        <span
          key={particle.id}
          className="snowflake-particle absolute top-0 rounded-full bg-[#F9F6EE]/40"
          style={{
            left: particle.left,
            width: particle.size,
            height: particle.size,
            animationDuration: particle.duration,
            animationDelay: particle.delay,
          }}
        />
      ))}
    </div>
  );
}

"use client";

export default function FloatingElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating orbs */}
      <div className="absolute top-1/4 left-[10%] w-64 h-64 bg-neon-cyan/5 rounded-full blur-3xl animate-float" />
      <div className="absolute top-1/3 right-[15%] w-48 h-48 bg-neon-cyan/8 rounded-full blur-2xl animate-float-delayed" />
      <div className="absolute bottom-1/4 left-[20%] w-32 h-32 bg-neon-cyan/10 rounded-full blur-2xl animate-float-slow" />

      {/* Geometric shapes */}
      <svg
        className="absolute top-20 right-[10%] w-16 h-16 text-neon-cyan/10 animate-float-delayed"
        viewBox="0 0 64 64"
        fill="none"
      >
        <rect
          x="8"
          y="8"
          width="48"
          height="48"
          rx="8"
          stroke="currentColor"
          strokeWidth="1.5"
          transform="rotate(15 32 32)"
        />
      </svg>
      <svg
        className="absolute bottom-32 right-[25%] w-12 h-12 text-neon-cyan/15 animate-float"
        viewBox="0 0 48 48"
        fill="none"
      >
        <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="24" cy="24" r="10" stroke="currentColor" strokeWidth="1" />
      </svg>
      <svg
        className="absolute top-1/2 left-[5%] w-20 h-20 text-neon-cyan/8 animate-float-slow"
        viewBox="0 0 80 80"
        fill="none"
      >
        <polygon
          points="40,8 72,60 8,60"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}

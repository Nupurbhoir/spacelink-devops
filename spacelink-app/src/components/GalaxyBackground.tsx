"use client";
import Image from "next/image";

export default function GalaxyBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 bg-black">
      {/* Photorealistic Galaxy Background */}
      <div className="absolute inset-0 opacity-70">
        <Image
          src="/realistic_galaxy.png"
          alt="Galaxy Background"
          fill
          priority
          className="object-cover"
        />
      </div>

      {/* Photorealistic Mars */}
      <div className="absolute top-[10%] right-[5%] w-64 h-64 mix-blend-screen opacity-90 animate-pulse" style={{ animationDuration: '10s' }}>
        <Image
          src="/realistic_mars.png"
          alt="Mars"
          fill
          className="object-contain"
        />
      </div>

      {/* Photorealistic Moon */}
      <div className="absolute bottom-[10%] left-[5%] w-80 h-80 mix-blend-screen opacity-80">
        <Image
          src="/realistic_moon.png"
          alt="Moon"
          fill
          className="object-contain"
        />
      </div>

      {/* Photorealistic Spaceship */}
      <div className="absolute top-[40%] left-[-20%] w-96 h-96 mix-blend-screen opacity-100 animate-fly-spaceship">
        <Image
          src="/realistic_spaceship.png"
          alt="Spaceship"
          fill
          className="object-contain"
        />
      </div>
    </div>
  );
}

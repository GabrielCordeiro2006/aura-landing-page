"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useWaitlist } from "@/components/WaitlistModal";
import MagneticButton from "@/components/MagneticButton";

export default function Hero() {
  const { openModal } = useWaitlist();
  const heroRef = useRef(null);
  const cardRef = useRef(null);

  // Parallax on scroll via framer-motion
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const translateY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  // Fake 3D tilt via mouse coordinates
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, scale: 1 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;

    setTilt({ rotateX, rotateY, scale: 1.03 });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, scale: 1 });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center overflow-hidden px-6 sm:px-12 py-24 bg-[var(--color-bg)]"
    >
      {/* Background radial gradient glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center">
        <div className="w-[600px] h-[600px] sm:w-[900px] sm:h-[900px] rounded-full bg-gradient-to-tr from-[var(--color-aura)]/25 to-[var(--color-cta)]/15 blur-[140px] opacity-80 transform -translate-y-20" />
      </div>

      <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center z-10">
        {/* Asymmetric left column with editorial spacing */}
        <div className="lg:col-span-7 flex flex-col items-start text-left gap-8">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[var(--color-bg-alt)] border border-[var(--color-aura)]/40 text-xs font-mono text-[var(--color-text)]">
            <span className="w-2 h-2 rounded-full bg-[var(--color-cta)] glow-sm animate-pulse" />
            Condução Óssea de Próxima Geração
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[var(--color-text)] font-[family-name:var(--font-heading)] leading-[1.05]">
            Som sem fones. <br />
            <span className="text-[var(--color-accent)]">O mundo sem filtros.</span>
          </h1>

          <p className="text-lg sm:text-xl text-[var(--color-text-secondary)] max-w-xl font-[family-name:var(--font-sans)] leading-relaxed font-light">
            O som simplesmente aparece, como se alguém sussurrasse direto na sua mandíbula. Sem obstruir seus ouvidos. Sem hastes. Sem peso.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-5 pt-2 w-full sm:w-auto">
            <MagneticButton>
              <button
                onClick={openModal}
                className="px-8 py-4 rounded-full bg-[var(--color-cta)] text-[var(--color-text)] font-bold text-base text-center transition-all duration-300 hover:scale-105 glow cursor-pointer w-full sm:w-auto"
              >
                Entrar na lista de espera
              </button>
            </MagneticButton>
            <a
              href="#como-funciona"
              className="px-8 py-4 rounded-full bg-[var(--color-bg-alt)] text-[var(--color-text)] font-medium text-base text-center transition-all duration-300 hover:bg-[var(--color-aura)]/30 border border-[var(--color-bg-alt)]"
            >
              Entender a tecnologia
            </a>
          </div>
        </div>

        {/* Asymmetric right column: Product Image with Parallax & Fake 3D Tilt */}
        <div className="lg:col-span-5 flex items-center justify-center relative">
          <motion.div
            style={{ y: translateY }}
            className="relative w-full max-w-md aspect-square flex items-center justify-center"
          >
            {/* Aura glow background behind product image */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[var(--color-aura)]/50 to-[var(--color-cta)]/30 blur-3xl transform scale-95 opacity-80 glow-lg" />

            {/* Interactive Tilt Container */}
            <div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${tilt.scale})`,
                transition: isHovered
                  ? "transform 0.1s ease-out"
                  : "transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)",
                transformStyle: "preserve-3d",
              }}
              className="relative w-full h-[400px] sm:h-[450px] rounded-3xl overflow-hidden border border-[var(--color-aura)]/40 bg-[var(--color-bg-alt)]/60 backdrop-blur-md shadow-2xl glow cursor-pointer"
            >
              <Image
                src="/images/aura-product.jpg"
                alt="Aura - Dispositivo de Condução Óssea"
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover rounded-2xl select-none pointer-events-none"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

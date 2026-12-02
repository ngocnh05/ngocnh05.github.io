"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ProjectShowcaseCardProps } from "@/types/projectsPageInfo";
import { FaCode } from "react-icons/fa6";
import { IoDocumentAttach } from "react-icons/io5";
import { useApp } from "@/context/AppContext";

export default function ProjectShowcaseCard({
  title,
  description,
  techs,
  codeUrl,
  detailUrl,
  media,
  className = ""
}: ProjectShowcaseCardProps) {
  const { t } = useApp();
  // Create transition
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <section ref={ref} className={`w-full ${className} px-3 sm:px-6 md:px-10 overflow-y-hidden`}>
      {/* Wrapper */}
      <motion.div 
        initial={{ opacity: 0, y: 100 }}
        animate={inView? {opacity: 1, y: 0} : {}}
        transition={{ duration: 1.2, ease: "easeOut"}}
        className="relative mx-auto max-w-5xl rounded-2xl border border-white/90">

          {/* Media area: Khung demo dự án */}
          <div className="relative overflow-hidden rounded-t-2xl bg-[#1e2a4a]/90 aspect-16/9 flex items-center justify-center border-b border-white/20 select-none">
            {media?.type === "image" && media.src ? (
              <Image
                src={media.src}
                alt={media.alt || title}
                fill
                className="object-cover"
              />
            ) : media?.type === "video" && media.src ? (
              <video
                src={media.src}
                poster={media.poster}
                controls
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="relative w-full h-full flex flex-col items-center justify-center p-6 md:p-10 text-center bg-gradient-to-br from-[#0f172a] via-[#13223f] to-[#0b1324]">
                <div
                  className="absolute inset-0 opacity-20 pointer-events-none"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 1px 1px, rgba(138, 203, 211, 0.45) 1px, transparent 0)",
                    backgroundSize: "24px 24px",
                  }}
                />
                <div className="relative z-10 flex flex-col items-center max-w-xl">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-[#26aec3]/15 border border-[#26aec3]/40 flex items-center justify-center mb-4 text-[#8acbd3] shadow-lg">
                    <FaCode className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.2em] text-[#8acbd3] mb-2">
                    {t.projects.demoFrame}
                  </span>
                  <h4 className="text-base md:text-xl font-bold text-white leading-snug">
                    {title}
                  </h4>
                  <p className="mt-2 text-xs md:text-sm text-white/70">
                    {codeUrl ? t.projects.demoFrameSize : t.projects.demoFrameRatio}
                  </p>
                </div>
              </div>
            )}
          </div>

        {/* BOTTOM: Purple info panel (overlaps) */}
        <div
          className="relative rounded-b-2xl px-7 py-8 shadow-2xl ring-1 ring-white/10 bg-[#7ca7d4]"
        >
          <p className="text-xl md:text-xl lg:text-2xl font-semibold tracking-tight uppercase text-[#4d2d48] mb-2">
            {title}
          </p>

          <p className="text-xs md:text-sm lg:text-base leading-relaxed text-[#4a1945]">
            {description}
          </p>

          {/* Tech chips */}
          <div className="mt-5 flex flex-wrap gap-2">
            {techs.map((t) => (
              <span
                key={t}
                className="text-[10px] md:text-sm font-medium rounded-full border border-[#4d2d48]/50 bg-[#4d2d48]/10 px-3 py-1 text-white/80"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {codeUrl ? (
              <Link
                href={codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                    inline-flex items-center gap-2 rounded-xl 
                    border border-[#4d2d48]/50 bg-[#4d2d48]/40 px-4 py-2 
                    text-xs md:text-sm lg:text-base font-semibold text-white 
                    shadow-sm transition hover:bg-[#4d2d48]/20 hover:scale-[1.06]
                    focus:outline-none focus:ring-2 focus:ring-white/30"
              >
                {/* simple icon */}
                <FaCode className="w-4 h-4 md:w-6 md:h-6"/> {t.projects.viewCode}
              </Link>
            ) : null}

            {detailUrl ? (
              <Link
                href={detailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                    inline-flex items-center gap-2 rounded-xl
                    border border-[#4d2d48]/50 bg-[#4d2d48]/40 px-4 py-2 
                    text-xs md:text-sm lg:text-base font-semibold text-white 
                    shadow-sm transition hover:bg-[#4d2d48]/20 hover:scale-[1.06]
                    focus:outline-none focus:ring-2 focus:ring-white/30
                "
              >
                <IoDocumentAttach className="w-4 h-4 md:w-6 md:h-6"/> {t.projects.viewDetail}
              </Link>
            ) : null}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

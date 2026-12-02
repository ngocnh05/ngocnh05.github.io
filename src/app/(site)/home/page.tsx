"use client";

import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { HOMEPAGE_BASIC_INFOR } from "@/lib/homePageInfo";
import Stack from "@/components/home/CardRotate";
import CardWhatICanDo from "@/components/home/CardWhatIcanDo";
import ScrollHint from "@/components/ScrollHint";
import LinkButton from "@/components/LinkButton";
import ResumeModal from "@/components/home/ResumeModal";
import {
  SiFigma,
  SiDiagramsdotnet,
  SiAdobephotoshop,
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiAndroid,
  SiKotlin,
  SiSqlite,
  SiGithub,
} from "react-icons/si";
import {
  FiCheckCircle,
  FiVideo,
  FiVolume2,
  FiCode,
  FiDatabase,
  FiCpu,
  FiGlobe,
  FiSmartphone,
  FiLayers,
} from "react-icons/fi";

export default function Home() {
    const { t } = useApp();
    const info = HOMEPAGE_BASIC_INFOR;
    const [isResumeOpen, setIsResumeOpen] = useState(false);

    const highlightCards = [
        {
            id: 1,
            badge: "01 · WEB & SYSTEMS",
            title: "HonuHome (SmartTro)",
            subtitle: "Next.js 16 · React 19 · TypeScript · Zod",
            detail: "Full boarding house & invoice management platform with ERD architecture & QA/QC workflows.",
            icon: FiGlobe,
            accent: "from-cyan-500/25 via-sky-500/15 to-slate-900/95",
        },
        {
            id: 2,
            badge: "02 · ANDROID & SQLITE",
            title: "SpaceShooter & ContactManager",
            subtitle: "Java · Kotlin · Jetpack Compose · SQLite",
            detail: "2D Canvas game with Bound Service & BroadcastReceiver, plus multithreaded SQLite CRUD apps.",
            icon: FiSmartphone,
            accent: "from-emerald-500/25 via-teal-500/15 to-slate-900/95",
        },
        {
            id: 3,
            badge: "03 · UI/UX, QA & AI PATH",
            title: t.home.fullname,
            subtitle: t.home.photoCardRatio,
            detail: "Combining IT software engineering, Figma UX design, and quality assurance toward practical AI systems.",
            icon: FiCpu,
            accent: "from-indigo-500/25 via-blue-500/15 to-slate-900/95",
        },
    ];

    const whatICanDoSections = [
        {
            title: t.home.spec1Title,
            contain: t.home.spec1Bullets,
            imageSrc: "/deploy_image.png",
            imageAlt: "Web Development & System Architecture",
            isReverse: false,
            tools: [
                { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
                { name: "React", icon: SiReact, color: "#61DAFB" },
                { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
                { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
                { name: "Git & GitHub", icon: SiGithub, color: "#FFFFFF" },
            ],
        },
        {
            title: t.home.spec2Title,
            contain: t.home.spec2Bullets,
            imageSrc: "/ml_image.png",
            imageAlt: "Android Mobile & Database Systems",
            isReverse: true,
            tools: [
                { name: "Java", icon: FiCode, color: "#F89820" },
                { name: "Kotlin", icon: SiKotlin, color: "#7F52FF" },
                { name: "Android SDK", icon: SiAndroid, color: "#3DDC84" },
                { name: "SQLite", icon: SiSqlite, color: "#60A5FA" },
                { name: "Multithreading", icon: FiDatabase, color: "#34D399" },
            ],
        },
        {
            title: t.home.spec3Title,
            contain: t.home.spec3Bullets,
            imageSrc: "/computer_graphic_image.png",
            imageAlt: "UI/UX Design, QA & Multimedia",
            isReverse: false,
            tools: [
                { name: "Figma", icon: SiFigma, color: "#F24E1E" },
                { name: "draw.io / ERD", icon: SiDiagramsdotnet, color: "#F08705" },
                { name: "QA / Testing", icon: FiCheckCircle, color: "#34D399" },
                { name: "Photoshop", icon: SiAdobephotoshop, color: "#31A8FF" },
                { name: "CapCut & AI TTS", icon: FiVideo, color: "#22D3EE" },
                { name: "UI/UX Flows", icon: FiLayers, color: "#C084FC" },
                { name: "Audio / Voice", icon: FiVolume2, color: "#4ADE80" },
            ],
        },
    ];

    return (
        <section className="w-full">
            {/* Basic information */}
            <div className="grid grid-cols-1 lg:grid-cols-2 lg:mt-20">
                {/* Information */}
                <div className="p-8 md:pt-20 lg:pt-20">
                    <h1 className="flex items-center justify-center lg:mt-10">{t.home.fullname}</h1>
                    <h2 className="flex items-center justify-center mt-4">( {t.home.position} )</h2>
                    <p className="text-center mt-4 text-white/85 italic leading-relaxed max-w-lg md:max-w-xl [text-wrap:balance] mx-auto">{t.home.description}</p>
                    <LinkButton
                        href={info.linkToResume}
                        target="_blank"
                        aria-label={t.home.seeResume}
                        className="flex justify-center mt-4"
                        textToShow={t.home.seeResume}
                        onClick={(e) => {
                            e.preventDefault();
                            setIsResumeOpen(true);
                        }}
                    />

                </div>
                {/* Interactive Highlight Cards Stack */}
                <div className="w-full flex justify-center lg:justify-start">
                    <div className="h-80 w-80 md:h-104 md:w-104 lg:h-112 lg:w-112 flex items-center justify-center">
                        <Stack
                            randomRotation={false}
                            sensitivity={120}
                            sendToBackOnClick
                            cards={highlightCards.map((item) => {
                                const CardIcon = item.icon;
                                return (
                                    <div
                                        key={item.id}
                                        className={`relative w-full h-full rounded-2xl border border-white/25 bg-gradient-to-br ${item.accent} backdrop-blur-xl overflow-hidden flex flex-col justify-between p-6 md:p-8 select-none shadow-[0_18px_60px_rgba(0,0,0,0.45)]`}
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="text-[11px] md:text-xs font-semibold tracking-widest text-[#8acbd3] uppercase bg-white/5 border border-white/15 px-3 py-1 rounded-full">
                                                {item.badge}
                                            </span>
                                            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-[#8acbd3]">
                                                <CardIcon className="w-5 h-5" />
                                            </div>
                                        </div>

                                        <div className="my-auto py-4">
                                            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                                                {item.title}
                                            </h3>
                                            <p className="mt-2 text-xs md:text-sm font-semibold text-[#8acbd3]">
                                                {item.subtitle}
                                            </p>
                                            <p className="mt-3 text-xs md:text-sm text-white/80 leading-relaxed">
                                                {item.detail}
                                            </p>
                                        </div>

                                        <div className="flex items-center justify-between pt-3 border-t border-white/10 text-[11px] text-white/60">
                                            <span>github.com/ngocnh05</span>
                                            <span>Click / Drag card →</span>
                                        </div>
                                    </div>
                                );
                            })}
                            autoplay
                            autoplayDelay={3500}
                            pauseOnHover
                        />
                    </div>
                </div>
                
            </div>

            {/* Scroll hint */}
            <div className="w-full flex justify-center mt-12 mb-4">
                <ScrollHint id='what-i-can-do' />
            </div>

            {/* What I can do */}
            <div id='what-i-can-do' className="flex flex-col mt-20 md:mt-28 lg:mt-36 pt-4">
                <h1 className="flex items-center justify-center text-center">{t.home.whatICanDoTitle}</h1>
                <div className="flex flex-col justify-center mb-10 mt-10 md:mt-20 gap-20 md:gap-30">
                    { whatICanDoSections.map((item, idx) => (
                        <CardWhatICanDo  
                            key={idx}
                            title={item.title}
                            contain={item.contain}
                            imageSrc={item.imageSrc}
                            imageAlt={item.imageAlt}
                            tools={item.tools}
                            isReverse={item.isReverse}
                        />
                    ))
                    }
                </div>
            </div>

            {/* Resume Preview Modal */}
            <ResumeModal
                isOpen={isResumeOpen}
                onClose={() => setIsResumeOpen(false)}
                previewUrl={info.resumePreviewUrl || ""}
                driveUrl={info.linkToResume}
            />

        </section>
    )
}
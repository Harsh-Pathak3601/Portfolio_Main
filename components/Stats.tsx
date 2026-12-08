"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { GitHubCalendar } from "react-github-calendar";
import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiNodedotjs,
  SiMongodb,
  SiPostgresql,
  SiPython,
  SiDocker,
  SiFigma,
  SiGit,
  SiExpress,
  SiCplusplus,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { Terminal as TerminalIcon, X } from "lucide-react";

const skills = [
  { name: "React", icon: <SiReact className="text-[#0284c7]" />, category: "FRONTEND" },
  { name: "Next.js", icon: <SiNextdotjs className="text-[#352A28]" />, category: "FRAMEWORK" },
  { name: "Tailwind", icon: <SiTailwindcss className="text-[#06b6d4]" />, category: "STYLING" },
  { name: "TypeScript", icon: <SiTypescript className="text-[#2563eb]" />, category: "LANGUAGE" },
  { name: "Node.js", icon: <SiNodedotjs className="text-[#16a34a]" />, category: "RUNTIME" },
  { name: "Python", icon: <SiPython className="text-[#ca8a04]" />, category: "LANGUAGE" },
  { name: "MongoDB", icon: <SiMongodb className="text-[#15803d]" />, category: "DATABASE" },
  { name: "Docker", icon: <SiDocker className="text-[#0284c7]" />, category: "DEVOPS" },
  { name: "Figma", icon: <SiFigma className="text-[#9333ea]" />, category: "DESIGN" },
  { name: "PostgreSQL", icon: <SiPostgresql className="text-[#1d4ed8]" />, category: "DATABASE" },
  { name: "Express", icon: <SiExpress className="text-[#352A28]" />, category: "BACKEND" },
  { name: "Git", icon: <SiGit className="text-[#F05032]" />, category: "TOOLS" },
  { name: "C++", icon: <SiCplusplus className="text-[#2563eb]" />, category: "SYSTEMS" },
  { name: "Java", icon: <FaJava className="text-[#dc2626]" />, category: "CORE" },
];

const TerminalPreview = () => (
  <div className="w-full h-36 bg-[#E6D5BE]/40 rounded-sm border border-[#352A28]/25 p-4 font-mono text-[11px] flex flex-col gap-1.5 overflow-hidden pointer-events-none transition-all duration-300 relative">
    <div className="flex items-center justify-between pb-1.5 mb-1 border-b border-[#352A28]/15 relative z-20">
      <span className="text-[9px] tracking-[0.2em] text-[#702C43] uppercase font-semibold">
        HARSH_PERSONAL_TERMINAL
      </span>
      <span className="text-[9px] tracking-[0.14em] text-[#B8755A] uppercase tabular-nums">
        CLI
      </span>
    </div>
    <div className="text-[#702C43] font-medium truncate z-20">➜ ~ access core_metrics</div>
    <div className="text-[#352A28]/65 italic truncate z-20">Initializing virtual environment...</div>
    <div className="text-[#352A28] truncate z-20">Authenticated as: HARSH_PATHAK</div>
    <div className="text-[#702C43] flex items-center gap-1.5 mt-auto z-20 font-medium">
      <span className="shrink-0">➜</span>
      <span className="whitespace-nowrap shrink-0">admin@harsh:~$</span>
      <span className="w-2 h-3 bg-[#702C43] animate-pulse shrink-0" />
    </div>
  </div>
);

const TerminalModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [input, setInput] = useState("");
  const initialHistory = [
    { type: "sys", text: "HARSH_STUDIO_CONSOLE v4.2" },
    { type: "sys", text: "SESSION: HARSH PATHAK (MUMBAI, INDIA)" },
    {
      type: "resp",
      text: "Available commands: 'help', 'bio', 'skills', 'projects', 'socials', 'resume', 'clear', 'exit'",
    },
  ];
  const [history, setHistory] = useState<any[]>(initialHistory);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setInput("");
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [history]);

  if (!isOpen) return null;

  const handleCmd = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.toLowerCase().trim();
    if (!cmd) return;
    if (cmd === "exit" || cmd === "close") {
      onClose();
      return;
    }

    let response: any = `Command not recognized: '${cmd}'. Type 'help' for options.`;

    if (cmd === "help") response = "Commands: bio, skills, projects, socials, resume, clear, exit";
    if (cmd === "bio")
      response = "Harsh Pathak: Full-Stack Engineer & Systems Builder based in Mumbai, India.";
    if (cmd === "skills")
      response = "CORE: Next.js, TypeScript, Python, Node.js, Docker, Java, PostgreSQL, Tailwind.";
    if (cmd === "projects") response = "01. CivixShield | 02. Starknet AI | 03. PayPulse | 04. Dhwani AI";

    if (cmd === "resume") {
      response = (
        <div className="mt-2 p-3 bg-[#702C43]/30 rounded-sm border border-[#C58F91]/40 w-fit">
          <a
            href="/Harsh_Pathak_Resume.pdf"
            target="_blank"
            className="text-[#F4EEE5] font-medium hover:text-[#C58F91] underline underline-offset-4 flex items-center gap-2"
          >
            ➜ DOWNLOAD: Harsh_Pathak_Resume.pdf
          </a>
        </div>
      );
    }

    if (cmd === "socials") {
      response = (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
          <a
            href="https://github.com/Harsh-Pathak3601"
            target="_blank"
            className="text-[#E6D5BE] hover:text-[#C58F91]"
          >
            ➜ GitHub: Harsh-Pathak3601
          </a>
          <a
            href="https://linkedin.com/in/harsh-pathak-199503370/"
            target="_blank"
            className="text-[#E6D5BE] hover:text-[#C58F91]"
          >
            ➜ LinkedIn: /in/harsh-pathak
          </a>
          <a
            href="mailto:pathakharsh3601@gmail.com"
            className="text-[#E6D5BE] hover:text-[#C58F91]"
          >
            ➜ Email: pathakharsh3601@gmail.com
          </a>
          <a
            href="https://instagram.com/harsh._.pathak1905"
            target="_blank"
            className="text-[#E6D5BE] hover:text-[#C58F91]"
          >
            ➜ Instagram: @harsh._.pathak1905
          </a>
        </div>
      );
    }

    if (cmd === "clear") {
      setHistory(initialHistory);
    } else {
      setHistory((prev) => [...prev, { type: "cmd", text: cmd }, { type: "resp", text: response }]);
    }
    setInput("");
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-[#352A28]/80 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-6 font-mono text-[#F4EEE5]">
      <div className="w-full max-w-3xl h-[80vh] bg-[#352A28] rounded-sm border border-[#C58F91]/40 flex flex-col shadow-[8px_8px_0px_0px_#702C43] overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#F4EEE5]/15 bg-[#352A28]">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#C58F91]">
            <TerminalIcon size={14} />
            <span>HARSH_PATHAK &mdash; VIRTUAL_CONSOLE</span>
          </div>
          <button
            onClick={onClose}
            className="inline-flex items-center gap-1 px-3 py-1 bg-[#702C43] hover:bg-[#C58F91] text-[#F4EEE5] hover:text-[#352A28] text-[11px] uppercase tracking-wider chamfer-btn transition-colors"
          >
            <span>Close</span>
            <X size={13} />
          </button>
        </div>

        <div className="flex-1 p-5 sm:p-6 overflow-hidden flex flex-col">
          <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-3 text-xs sm:text-sm pr-2">
            {history.map((line, i) => (
              <div key={i} className="break-words">
                {line.type === "cmd" ? (
                  <div className="flex items-center gap-2 text-[#C58F91]">
                    <span>harsh@studio:~$</span>
                    <span className="font-semibold text-[#F4EEE5]">{line.text}</span>
                  </div>
                ) : line.type === "sys" ? (
                  <div className="text-[#B8755A] uppercase tracking-wider text-xs">{line.text}</div>
                ) : (
                  <div className="text-[#E6D5BE] pl-3 leading-relaxed">{line.text}</div>
                )}
              </div>
            ))}
          </div>

          <form
            onSubmit={handleCmd}
            className="mt-4 pt-3 border-t border-[#F4EEE5]/15 flex items-center gap-2"
          >
            <span className="text-[#C58F91] text-xs sm:text-sm shrink-0">harsh@studio:~$</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type 'help' or command..."
              className="flex-1 bg-transparent border-none outline-none text-xs sm:text-sm text-[#F4EEE5] placeholder-[#E6D5BE]/35"
              autoFocus
            />
            <button
              type="submit"
              className="px-4 py-1.5 bg-[#702C43] hover:bg-[#C58F91] text-[#F4EEE5] hover:text-[#352A28] text-[11px] uppercase tracking-wider chamfer-btn transition-colors"
            >
              Run
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export const Stats = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hoveredCommit, setHoveredCommit] = useState<{ count: number; date: string } | null>(null);

  return (
    <section
      id="about"
      className="w-full bg-[#E6D5BE]/45 text-[#352A28] py-20 sm:py-28 px-4 sm:px-6 lg:px-10 border-b border-[#352A28]/20"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-12 text-center px-4">
          <h1 className="font-bold text-4xl md:text-5xl lg:text-6xl text-center tracking-tight leading-tight font-serif text-[#352A28]">
            Engineering <span className="text-[#702C43]">Snapshot</span>
          </h1>
          <p className="mt-3 text-base md:text-lg text-[#352A28]/75 font-kaushan max-w-2xl mx-auto">
            Proof of my skills, consistency, and problem-solving approach.
          </p>
        </div>

        {/* Symmetrical Architectural Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Row 1, Left: Core Tech Stack Marquee (7 cols) */}
          <div className="lg:col-span-7 bg-[#F4EEE5] p-6 sm:p-8 editorial-card flex flex-col justify-between gap-6 h-full overflow-hidden">
            <div className="flex flex-col items-center text-center">
              <span className="font-mono text-xs sm:text-sm uppercase italic tracking-[0.22em] text-[#702C43] font-semibold">
                MY TECH STACKS
              </span>
              <div className="w-8 h-[2.5px] bg-[#702C43] rounded-full mt-1.5" />
            </div>

            {/* Single Infinite Marquee */}
            <div className="relative w-full overflow-hidden py-2 my-auto">
              <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#F4EEE5] to-transparent z-10" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#F4EEE5] to-transparent z-10" />

              <motion.div
                className="flex gap-3 w-max"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
              >
                {[...skills, ...skills].map((skill, idx) => (
                  <div
                    key={`skill-${idx}`}
                    className="flex items-center gap-2.5 px-4 py-3 bg-[#E6D5BE]/45 hover:bg-[#E6D5BE] border border-[#352A28]/18 hover:border-[#702C43] rounded-sm transition-colors shrink-0"
                  >
                    <span className="text-xl shrink-0">{skill.icon}</span>
                    <span className="font-sans text-xs sm:text-sm font-semibold text-[#352A28] whitespace-nowrap">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </motion.div>
            </div>

            <p className="text-center font-mono text-[11px] uppercase italic tracking-[0.2em] text-[#352A28]/65">
              TOOLS I USE TO BUILD SEAMLESS DIGITAL EXPERIENCES
            </p>
          </div>

          {/* Row 1, Right: Interactive Virtual CLI (5 cols) */}
          <div
            onClick={() => setIsModalOpen(true)}
            className="lg:col-span-5 bg-[#F4EEE5] p-6 sm:p-8 editorial-card flex flex-col justify-between gap-5 h-full cursor-pointer group"
          >
            <TerminalPreview />

            <div className="flex flex-col items-center text-center gap-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#702C43] leading-relaxed">
                CLICK TO EXPLORE HARSH&apos;S INTERACTIVE TERMINAL
              </p>
              <div className="w-16 h-[1px] bg-[#352A28]/25" />
              <p className="font-mono text-[11px] italic uppercase tracking-[0.2em] text-[#352A28]/70">
                EXECUTE COMMANDS TO INTERFACE.
              </p>
            </div>
          </div>

          {/* Row 2, Left: GitHub Impact (6 cols) */}
          <div className="lg:col-span-6 bg-[#F4EEE5] p-6 sm:p-8 editorial-card flex flex-col justify-between gap-5 h-full">
            <div className="flex flex-col items-center text-center">
              <span className="font-mono text-xs sm:text-sm uppercase italic tracking-[0.22em] text-[#702C43] font-semibold">
                GITHUB IMPACT
              </span>
              <div className="w-8 h-[2.5px] bg-[#702C43] rounded-full mt-1.5" />
            </div>

            <a
              href="https://github.com/Harsh-Pathak3601"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-[220px] flex items-center justify-center overflow-hidden border border-[#352A28]/20 bg-[#F4EEE5] p-3 rounded-sm"
            >
              <img
                src="https://github-readme-stats-fast.vercel.app/api?username=Harsh-Pathak3601&show_icons=true&hide_border=true&bg_color=F4EEE5&title_color=702C43&icon_color=702C43&text_color=352A28"
                alt="GitHub Stats"
                loading="lazy"
                className="max-h-full w-auto object-contain"
              />
            </a>

            <p className="text-center font-mono text-[11px] uppercase italic tracking-[0.2em] text-[#352A28]/65">
              OVERALL REPOSITORY STATISTICS
            </p>
          </div>

          {/* Row 2, Right: Most Used Languages (6 cols) */}
          <div className="lg:col-span-6 bg-[#F4EEE5] p-6 sm:p-8 editorial-card flex flex-col justify-between gap-5 h-full">
            <div className="flex flex-col items-center text-center">
              <span className="font-mono text-xs sm:text-sm uppercase italic tracking-[0.22em] text-[#702C43] font-semibold">
                MOST USED LANGUAGES
              </span>
              <div className="w-8 h-[2.5px] bg-[#702C43] rounded-full mt-1.5" />
            </div>

            <a
              href="https://github.com/Harsh-Pathak3601"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-[220px] flex items-center justify-center overflow-hidden border border-[#352A28]/20 bg-[#F4EEE5] p-3 rounded-sm"
            >
              <img
                src="https://github-readme-stats-fast.vercel.app/api/top-langs/?username=Harsh-Pathak3601&layout=compact&hide_border=true&bg_color=F4EEE5&title_color=702C43&text_color=352A28"
                alt="Most Used Languages"
                loading="lazy"
                className="max-h-full w-auto object-contain"
              />
            </a>

            <p className="text-center font-mono text-[11px] uppercase italic tracking-[0.2em] text-[#352A28]/65">
              LANGUAGE DISTRIBUTION
            </p>
          </div>

          {/* Row 3: Yearly GitHub Calendar (12 cols) */}
          <div className="lg:col-span-12 bg-[#F4EEE5] text-[#352A28] p-6 sm:p-8 editorial-card flex flex-col items-center gap-6">
            <div className="flex flex-col items-center text-center">
              <span className="font-mono text-xs sm:text-sm uppercase italic tracking-[0.22em] text-[#702C43] font-semibold">
                CONTRIBUTION ACTIVITY
              </span>
              <div className="w-8 h-[2.5px] bg-[#702C43] rounded-full mt-1.5" />
            </div>

            <div className="w-full flex flex-col items-center gap-3">
              <div className="h-7 flex items-center justify-center">
                <span className="font-mono text-[11px] text-[#352A28] px-3 py-1 bg-[#E6D5BE]/60 border border-[#352A28]/20 rounded-sm tabular-nums whitespace-nowrap">
                  {hoveredCommit
                    ? `${hoveredCommit.count} commit${hoveredCommit.count === 1 ? "" : "s"} on ${hoveredCommit.date}`
                    : "Hover any day to inspect commits"}
                </span>
              </div>

              <div className="w-full overflow-x-auto py-2 flex justify-center">
                <GitHubCalendar
                  username="Harsh-Pathak3601"
                  blockSize={13}
                  blockMargin={4}
                  fontSize={12}
                  colorScheme="light"
                  theme={{
                    light: ["#E5DAC6", "#F2C57C", "#D97941", "#9C343A", "#4A1525"],
                    dark: ["#E5DAC6", "#F2C57C", "#D97941", "#9C343A", "#4A1525"],
                  }}
                  renderBlock={(block, activity) =>
                    React.cloneElement(block, {
                      onMouseEnter: () =>
                        setHoveredCommit({
                          count: activity.count,
                          date: activity.date,
                        }),
                      onMouseLeave: () => setHoveredCommit(null),
                      style: { ...(block.props.style || {}), cursor: "pointer" },
                      children: (
                        <title>{`${activity.count} commit${activity.count === 1 ? "" : "s"} on ${activity.date}`}</title>
                      ),
                    })
                  }
                />
              </div>
            </div>

            <p className="text-center font-mono text-[11px] uppercase italic tracking-[0.2em] text-[#352A28]/65">
              YEARLY GITHUB COMMIT GRAPH
            </p>
          </div>
        </div>
      </div>

      <TerminalModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};

export default Stats;

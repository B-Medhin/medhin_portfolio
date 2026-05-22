"use client";
import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";

const PROJECTS = [
  {
    title: "yishakeditions.com",
    subtitle: "Production Digital Art Marketplace",
    description:
      "Architected and launched a comprehensive full-stack e-commerce marketplace from scratch in an intensive 1-month timeline. Engineered a custom data-driven Admin Dashboard for inventory tracking and integrated a secure payment gateway API.",
    tech: ["Vue.js", "Inertia.js", "Laravel", "Tailwind CSS", "MySQL", "Payment API"],
    github: "https://github.com/B-Medhin/yishak-art",
  },
  {
    title: "Enhance Resume",
    subtitle: "Low-Latency Conversation Engines",
    description:
      "Designed and deployed context-aware, highly conversational AI voice agents. Leveraged n8n workflow frameworks and Retell AI structures to optimize real-time user interaction pipelines with low-latency responses.",
    tech: ["Retell AI", "n8n Automation", "Prompt Engineering", "REST APIs"],
    github: "https://github.com/B-Medhin/enhance-resume",
  },
  {
    title: "Data Science & Generative Models",
    subtitle: "Advanced Neural Frameworks",
    description:
      "Conducted intensive data modeling, data pipeline preprocessing configurations, and deep learning model training routines, specifically focusing on Generative Adversarial Networks (GANs).",
    tech: ["Python", "Model Training", "Data Science", "GANs"],
    github: "https://github.com/B-Medhin/DSBootcamp.git",
  },
];

const SKILLS_ROW_1 = [
  { 
    name: "CSS3", 
    icon: (
      <svg className="w-12 h-12 text-[#1572B6]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M1.5 0h21l-1.9 21.2L12 24l-8.6-2.8L1.5 0zm17.3 5.3H6.8l.2 2.7h11.4l-.3 3.5H7.3l.3 2.7h10.9l-.5 5.3-6 1.9-6-1.9-.4-4.2h2.7l.2 2 3.5 1.1 3.5-1.1.3-3.7H4l-.7-8.2h15.7l-.2 2.6z"/>
      </svg>
    ) 
  },
  { 
    name: "JavaScript", 
    icon: (
      <svg className="w-12 h-12 text-[#F7DF1E]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M0 0h24v24H0V0zm21.7 18c-.3-.9-1-1.5-2.2-1.8-1.2-.3-2-.5-2-.9 0-.4.3-.6.9-.6.6 0 .9.3 1.1.9h2.3c-.3-1.8-1.5-2.6-3.4-2.6-2.2 0-3.3 1.2-3.3 2.7 0 2 1.8 2.5 3.5 2.9 1.5.3 1.9.7 1.9 1.2 0 .6-.6.9-1.3.9-1 0-1.4-.5-1.7-1.3H13c.2 2.1 1.6 3.1 4 3.1 2.5 0 3.7-1.2 3.7-3.1.1-1.2-.5-2-1.9-2.4zM10.8 14H8.4v5.1c0 1.2-.5 1.7-1.4 1.7-.8 0-1.3-.4-1.3-1.3v-1H3.4v1.1c0 2.2 1.3 3.2 3.6 3.2 2.3 0 3.7-1.1 3.7-3.6V14z"/>
      </svg>
    ) 
  },
  { 
    name: "TypeScript", 
    icon: (
      <svg className="w-12 h-12 text-[#3178C6]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M0 0h24v24H0V0zm21.7 18c-.3-.9-1-1.5-2.2-1.8-1.2-.3-2-.5-2-.9 0-.4.3-.6.9-.6.6 0 .9.3 1.1.9h2.3c-.3-1.8-1.5-2.6-3.4-2.6-2.2 0-3.3 1.2-3.3 2.7 0 2 1.8 2.5 3.5 2.9 1.5.3 1.9.7 1.9 1.2 0 .6-.6.9-1.3.9-1 0-1.4-.5-1.7-1.3H13c.2 2.1 1.6 3.1 4 3.1 2.5 0 3.7-1.2 3.7-3.1.1-1.2-.5-2-1.9-2.4zM12.4 14H4.5v2.2h2.7v7.5h2.4v-7.5h2.8V14z"/>
      </svg>
    ) 
  },
  { 
    name: "React", 
    icon: (
      <svg className="w-12 h-12 text-[#61DAFB]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 11.5c0 3.5-5.3 6.4-11.9 6.4-6.6 0-11.9-2.9-11.9-6.4C.2 8 5.5 5.1 12.1 5.1c6.6 0 11.9 2.9 11.9 6.4zm-11.9-4c-4.4 0-8 1.8-8 4s3.6 4 8 4 8-1.8 8-4-3.6-4-8-4zM2.3 6.5C4 3.4 9 1.2 14.8 1.2s10.1 2.2 11.8 5.3c1.7 3.1-1.1 6.3-6.9 6.3-5.8 0-10.9-3.2-12.6-6.3zm12.5-2.7c-3.9 0-7.3 1.4-8.5 3.4 1.2 2 4.6 3.4 8.5 3.4s7.3-1.4 8.5-3.4c-1.2-2-4.6-3.4-8.5-3.4zm-5.1 13.7c-1.7-3.1-6.8-6.3-12.6-6.3C1.3 11.2-1.5 8 .2 4.9 1.9 1.8 6.9 4 12.7 4s10.1 5.1 8.4 8.2c-.8 1.5-2.5 2.8-4.7 3.7z"/>
      </svg>
    ) 
  },
  { 
    name: "Next.js", 
    icon: (
      <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.711 17.712l-5.35-6.866v6.866H10.51V7.746h1.22l5.127 6.621V7.746h1.854v9.966h-.999z"/>
      </svg>
    ) 
  },
  { 
    name: "Tailwind CSS", 
    icon: (
      <svg className="w-12 h-12 text-[#38BDF8]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 6.036c-2.286 0-3.428 1.142-3.428 3.428 0 2.286 1.142 3.428 3.428 3.428 2.286 0 3.428-1.142 3.428-3.428 0-2.286-1.142-3.428-3.428-3.428zm-6 6c-2.286 0-3.428 1.143-3.428 3.429 0 2.286 1.142 3.428 3.428 3.428 2.286 0 3.428-1.142 3.428-3.428 0-2.286-1.142-3.429-3.428-3.429z"/>
      </svg>
    ) 
  },
];

const SKILLS_ROW_2 = [
  { 
    name: "Vue.js", 
    icon: (
      <svg className="w-12 h-12 text-[#42B883]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24,1.314L12,22.118L0,1.314h4.706L12,13.955L19.294,1.314H24z M17.412,1.314L12,10.669L6.588,1.314H2.353L12,18.016l9.647-16.702H17.412z"/>
      </svg>
    ) 
  },
  { 
    name: "Laravel", 
    icon: (
      <svg className="w-12 h-12 text-[#FF2D20]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M5.4 1v5.4H1V1h4.4zM23 11.8v11.2h-4.4V11.8H23zM17.6 6.4V23h-4.4V6.4h4.4z"/>
      </svg>
    ) 
  },
  { 
    name: "n8n Automation", 
    icon: (
      <svg className="w-12 h-12 text-[#FF6D5A]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    ) 
  },
  { 
    name: "Retell AI", 
    icon: (
      <svg className="w-12 h-12 text-[#6366F1]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 12 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
      </svg>
    ) 
  },
  { 
    name: "MySQL", 
    icon: (
      <svg className="w-12 h-12 text-[#00758F]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 5.58 2 10c0 4.42 4.48 8 10 8s10-3.58 10-8c0-4.42-4.48-8-10-8z"/>
      </svg>
    ) 
  },
  { 
    name: "Node.js", 
    icon: (
      <svg className="w-12 h-12 text-[#339933]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L3.5 6.9v9.8L12 21.6l8.5-4.9V6.9L12 2zm6.7 13.6l-6.7 3.9-6.7-3.9V8.4l6.7-3.9 6.7 3.9v7.2z"/>
      </svg>
    ) 
  },
];

const METRICS = [
  { val: "VILT", label: "Core Web Stack", color: "from-cyan-500/10 to-blue-500/10", text: "text-cyan-400" },
  { val: "4th", label: "Year Engineering", color: "from-violet-500/10 to-pink-500/10", text: "text-violet-400" },
  { val: "100%", label: "Hackathon Lead", color: "from-amber-500/10 to-orange-500/10", text: "text-amber-400" },
  { val: "AI", label: "Workflow Logic", color: "from-emerald-500/10 to-green-500/10", text: "text-emerald-400" },
];

export default function PremiumPortfolio() {
  const [darkMode, setDarkMode] = useState(true);
  const formRef = useRef<HTMLFormElement>(null);
  
  const [submissionStatus, setSubmissionStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setSubmissionStatus("sending");

    const SERVICE_ID = "service_yd9vpc4"; 
    const TEMPLATE_ID = "template_x62lihl";
    const PUBLIC_KEY = "0t0mnd1Uk9Ua3PADG";

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(() => {
        setSubmissionStatus("success");
        formRef.current?.reset();
        setTimeout(() => setSubmissionStatus("idle"), 4000);
      })
      .catch((error) => {
        console.error("EmailJS Error details:", error);
        setSubmissionStatus("error");
        setTimeout(() => setSubmissionStatus("idle"), 4000);
      });
  };

  return (
    <div
      className={`min-h-screen font-sans selection:bg-cyan-500/30 transition-colors duration-700 relative overflow-x-hidden ${
        darkMode ? "bg-neutral-950 text-neutral-100" : "bg-slate-50 text-slate-900"
      }`}
    >
      {/* Dynamic Marquee Keyframe System */}
      <style jsx global>{`
        @keyframes marqueeLeft {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marqueeRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .animate-marquee-left {
          display: flex;
          width: max-content;
          animation: marqueeLeft 25s linear infinite;
        }
        .animate-marquee-right {
          display: flex;
          width: max-content;
          animation: marqueeRight 25s linear infinite;
        }
        .animate-marquee-left:hover, .animate-marquee-right:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Ambient background accent blurs */}
      {darkMode && (
        <>
          <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute top-[30%] right-[-10%] w-[60vw] h-[60vw] bg-violet-600/10 rounded-full blur-[150px] pointer-events-none" />
          <div className="absolute bottom-[10%] left-[5%] w-[45vw] h-[45vw] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
        </>
      )}

      {/* Floating Header Navbar */}
      <nav className="fixed top-4 left-0 right-0 z-50 px-4">
        <div
          className={`max-w-5xl mx-auto backdrop-blur-xl rounded-2xl border transition-all duration-300 ${
            darkMode ? "bg-neutral-900/40 border-neutral-800" : "bg-white/40 border-slate-200"
          }`}
        >
          <div className="px-6 py-3 flex items-center justify-between shadow-xl">
            <h1 className="text-xl font-black tracking-tighter uppercase">
              Medhin<span className="text-cyan-400">.</span>
            </h1>

            <div className="flex items-center gap-6 text-sm font-medium">
              <div className="hidden md:flex items-center gap-6 opacity-80">
                <a href="#home" className="hover:text-cyan-400 transition-colors">Home</a>
                <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
                <a href="#skills" className="hover:text-cyan-400 transition-colors">Journey</a>
                <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
                <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
              </div>

              <div className={`h-4 w-[1px] hidden md:block ${darkMode ? "bg-neutral-800" : "bg-slate-200"}`} />

              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`w-9 h-9 flex items-center justify-center rounded-xl border transition-all ${
                  darkMode
                    ? "border-neutral-800 bg-neutral-900 text-yellow-400 hover:border-cyan-400"
                    : "border-slate-200 bg-white text-violet-600 hover:border-violet-500"
                }`}
              >
                {darkMode ? (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m0 13.5V21M4.22 4.22l1.58 1.58m12.42 12.42l1.58 1.58M3 12h2.25m13.5 0H21M5.8 18.2l1.58-1.58M18.2 5.8l1.58-1.58M12 7.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9z" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-24 relative">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 items-center w-full">
          <div className="md:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase border bg-cyan-400/10 border-cyan-400/20 text-cyan-400">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Full Stack & AI Automation
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-none">
              Engineering <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 bg-clip-text text-transparent">
                Digital Systems
              </span>
            </h1>

            <p className={`text-lg max-w-xl leading-relaxed ${darkMode ? "text-neutral-400" : "text-slate-600"}`}>
              I am <span className="font-semibold text-cyan-400">Medhin Benti</span>, a 4th-year Computer Science & Engineering student at ASTU. I design production-ready web marketplaces, execute model training workflows, and build autonomous AI infrastructure.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#projects"
                className="px-6 py-3.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-bold tracking-tight transition-all duration-300 shadow-lg shadow-cyan-400/20 hover:scale-[1.03]"
              >
                Explore Works
              </a>
              <a
                href="/Medhin_Benti_CV.pdf"
                download
                className={`px-6 py-3.5 rounded-xl border font-semibold tracking-tight transition-all duration-300 hover:scale-[1.03] ${
                  darkMode
                    ? "border-neutral-800 bg-neutral-900/50 hover:border-cyan-400 text-neutral-200"
                    : "border-slate-200 bg-white hover:border-violet-500 text-slate-700"
                }`}
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="md:col-span-5 flex justify-center relative">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400 to-violet-500 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition duration-500" />
              <div
                className={`relative w-72 h-72 md:w-80 md:h-80 rounded-3xl p-[2px] bg-gradient-to-tr ${
                  darkMode ? "from-neutral-800 to-neutral-700 group-hover:from-cyan-400 group-hover:to-violet-500" : "from-slate-200 to-slate-300"
                } transition-all duration-500 shadow-2xl`}
              >
                <div className={`w-full h-full rounded-[22px] overflow-hidden ${darkMode ? "bg-neutral-900" : "bg-slate-100"}`}>
                  <img
                    src="/medhin.png"
                    alt="Medhin Benti"
                    className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out scale-105 group-hover:scale-100"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 relative">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col items-center text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">Strategic Execution</h2>
            <div className="w-12 h-[3px] bg-cyan-400 rounded-full" />
          </div>

          <div className="grid md:grid-cols-12 gap-8 items-stretch">
            <div
              className={`md:col-span-7 rounded-3xl p-8 border backdrop-blur-md flex flex-col justify-center ${
                darkMode ? "bg-neutral-900/30 border-neutral-800/80" : "bg-white/70 border-slate-200"
              }`}
            >
              <h3 className="text-xl font-bold mb-4 text-cyan-400 tracking-tight">Biography & Leadership</h3>
              <p className={`leading-relaxed mb-4 ${darkMode ? "text-neutral-300" : "text-slate-600"}`}>
                Positioned at the intersection of full-stack engineering and data science, I map complex client visions into high-speed architectures. My academic focus spans theoretical computation and engineering logic at ASTU.
              </p>
              <p className={`leading-relaxed ${darkMode ? "text-neutral-400" : "text-slate-500"}`}>
                As the elected Executive Chairperson of the ASTU Student Association, I drove macro operations, orchestrating the institution's premier campus hackathon completely from initial structural definitions to final prize evaluations.
              </p>
            </div>

            <div className="md:col-span-5 grid grid-cols-2 gap-4">
              {METRICS.map((item, i) => (
                <div
                  key={i}
                  className={`rounded-2xl p-6 border backdrop-blur-sm bg-gradient-to-br ${item.color} ${
                    darkMode ? "border-neutral-800" : "border-slate-200"
                  } flex flex-col justify-center items-center text-center`}
                >
                  <span className={`text-3xl font-black ${item.text}`}>{item.val}</span>
                  <span className="text-xs mt-1 font-medium tracking-wide opacity-80">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FIXED: Core Stack & Technologies Section */}
      <section id="skills" className="py-32 relative">
        {/* Max Width Layout container to manage alignment and set outer padding */}
        <div className="max-w-6xl mx-auto px-6 sm:px-12 w-full">
          
          {/* Layout Wrapper with Side Borders */}
          <div className={`py-4 border-l border-r ${darkMode ? "border-neutral-800/80" : "border-slate-200"}`}>
            
            {/* Header */}
            <div className="flex flex-col items-center text-center mb-16 px-6">
              <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-4 uppercase">
                Tech <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">Stack</span>
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mb-6 rounded-full" />
              <p className={`text-base font-medium tracking-wide opacity-70 ${darkMode ? "text-neutral-400" : "text-slate-500"}`}>
                Technologies I work with
              </p>
            </div>

            {/* Marquee Row 1 Container */}
            <div className="w-full relative overflow-hidden mb-6 py-2">
              <div className={`absolute left-0 top-0 bottom-0 w-16 md:w-32 z-10 pointer-events-none transition-all ${
                darkMode ? "bg-gradient-to-r from-neutral-950 to-transparent" : "bg-gradient-to-r from-slate-50 to-transparent"
              }`} />
              <div className={`absolute right-0 top-0 bottom-0 w-16 md:w-32 z-10 pointer-events-none transition-all ${
                darkMode ? "bg-gradient-to-l from-neutral-950 to-transparent" : "bg-gradient-to-l from-slate-50 to-transparent"
              }`} />

              <div className="animate-marquee-left gap-4 pr-4">
                {[...SKILLS_ROW_1, ...SKILLS_ROW_1, ...SKILLS_ROW_1].map((skill, index) => (
                  <div
                    key={`row1-${index}`}
                    className={`w-[155px] h-[170px] flex flex-col items-center justify-center rounded-2xl border transition-all duration-300 transform cursor-pointer hover:scale-105 hover:-translate-y-1 ${
                      darkMode
                        ? "bg-[#121620]/70 border-neutral-800/80 hover:border-cyan-500/60 hover:bg-[#191f30] hover:shadow-lg hover:shadow-cyan-500/5"
                        : "bg-white border-slate-200 hover:border-violet-400 hover:shadow-md"
                    }`}
                  >
                    <div className="w-12 h-12 flex items-center justify-center mb-4 transition-transform duration-300">
                      {skill.icon}
                    </div>
                    <p className="font-semibold text-xs tracking-wider opacity-80 text-center px-2">{skill.name}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Marquee Row 2 Container */}
            <div className="w-full relative overflow-hidden py-2">
              <div className={`absolute left-0 top-0 bottom-0 w-16 md:w-32 z-10 pointer-events-none transition-all ${
                darkMode ? "bg-gradient-to-r from-neutral-950 to-transparent" : "bg-gradient-to-r from-slate-50 to-transparent"
              }`} />
              <div className={`absolute right-0 top-0 bottom-0 w-16 md:w-32 z-10 pointer-events-none transition-all ${
                darkMode ? "bg-gradient-to-l from-neutral-950 to-transparent" : "bg-gradient-to-l from-slate-50 to-transparent"
              }`} />

              <div className="animate-marquee-right gap-4 pr-4">
                {[...SKILLS_ROW_2, ...SKILLS_ROW_2, ...SKILLS_ROW_2].map((skill, index) => (
                  <div
                    key={`row2-${index}`}
                    className={`w-[155px] h-[170px] flex flex-col items-center justify-center rounded-2xl border transition-all duration-300 transform cursor-pointer hover:scale-105 hover:-translate-y-1 ${
                      darkMode
                        ? "bg-[#121620]/70 border-neutral-800/80 hover:border-purple-500/60 hover:bg-[#191f30] hover:shadow-lg hover:shadow-purple-500/5"
                        : "bg-white border-slate-200 hover:border-violet-400 hover:shadow-md"
                    }`}
                  >
                    <div className="w-12 h-12 flex items-center justify-center mb-4 transition-transform duration-300">
                      {skill.icon}
                    </div>
                    <p className="font-semibold text-xs tracking-wider opacity-80 text-center px-2">{skill.name}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="projects" className="py-32 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col items-center text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">Featured Applications</h2>
            <div className="w-12 h-[3px] bg-cyan-400 rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {PROJECTS.map((project, index) => (
              <div
                key={index}
                className={`group border rounded-3xl flex flex-col justify-between overflow-hidden transition-all duration-500 hover:-translate-y-2 shadow-xl ${
                  darkMode ? "bg-neutral-900/20 border-neutral-800/60 hover:border-neutral-700" : "bg-white border-slate-200"
                }`}
              >
                <div className="p-6 pb-0 flex justify-between items-center">
                  <span className="text-xs font-mono opacity-40">INDEX // 0{index + 1}</span>
                  <span className="w-2 h-2 rounded-full bg-neutral-700 group-hover:bg-cyan-400 transition-colors duration-300" />
                </div>

                <div className="p-6 pt-4 space-y-3 flex-grow">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight group-hover:text-cyan-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-xs font-medium text-cyan-400/80 tracking-wide mt-0.5">{project.subtitle}</p>
                  </div>
                  <p className={`text-sm leading-relaxed ${darkMode ? "text-neutral-400" : "text-slate-600"}`}>
                    {project.description}
                  </p>
                </div>

                <div className="p-6 pt-0 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((item, idx) => (
                      <span
                        key={idx}
                        className={`text-[11px] font-semibold px-2.5 py-1 rounded-md border ${
                          darkMode
                            ? "bg-neutral-900 border-neutral-800 text-neutral-300"
                            : "bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block text-center w-full py-2.5 rounded-xl font-bold text-sm tracking-tight border transition-all duration-300 ${
                      darkMode
                        ? "bg-neutral-900 border-neutral-800 hover:bg-cyan-400 hover:text-black hover:border-cyan-400"
                        : "bg-slate-50 border-slate-200 hover:bg-violet-600 hover:text-white hover:border-violet-600"
                    }`}
                  >
                    Source Architecture
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 relative">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-5 space-y-6">
              <div className="space-y-2">
                <h2 className="text-3xl font-extrabold tracking-tight">Get In Touch</h2>
                <p className={`text-sm ${darkMode ? "text-neutral-400" : "text-slate-600"}`}>
                  Available for full-stack engineering contracts, deep learning pipelines, and custom workflow automations.
                </p>
              </div>

              <div className="space-y-3 text-sm">
                {[
                  { label: "Email", val: "medhinbenti1@gmail.com" },
                  { label: "Location", val: "Adama, Ethiopia" },
                  { label: "University", val: "ASTU (CSE Faculty)" },
                ].map((info, i) => (
                  <div
                    key={i}
                    className={`p-4 rounded-xl border ${
                      darkMode ? "bg-neutral-900/40 border-neutral-800/80" : "bg-white border-slate-200"
                    }`}
                  >
                    <span className="text-[10px] font-bold uppercase tracking-widest opacity-40 block">{info.label}</span>
                    <span className="font-semibold tracking-tight mt-0.5 block">{info.val}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-7 w-full">
              <form
                ref={formRef}
                onSubmit={handleSendEmail}
                className={`border rounded-3xl p-6 space-y-4 shadow-xl ${
                  darkMode ? "bg-neutral-900/20 border-neutral-800/80" : "bg-white border-slate-200"
                }`}
              >
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="from_name"
                    placeholder="First Name"
                    className={`w-full px-4 py-3 rounded-xl text-sm outline-none border transition-all ${
                      darkMode
                        ? "bg-neutral-950 border-neutral-800 focus:border-cyan-400 text-white"
                        : "bg-slate-50 border-slate-200 focus:border-violet-500 text-black"
                    }`}
                    required
                  />
                  <input
                    type="email"
                    name="reply_to"
                    placeholder="Email Address"
                    className={`w-full px-4 py-3 rounded-xl text-sm outline-none border transition-all ${
                      darkMode
                        ? "bg-neutral-950 border-neutral-800 focus:border-cyan-400 text-white"
                        : "bg-slate-50 border-slate-200 focus:border-violet-500 text-black"
                    }`}
                    required
                  />
                </div>
                <textarea
                  rows={4}
                  name="message"
                  placeholder="Tell me about your project infrastructure needs..."
                  className={`w-full px-4 py-3 rounded-xl text-sm outline-none border resize-none transition-all ${
                    darkMode
                      ? "bg-neutral-950 border-neutral-800 focus:border-cyan-400 text-white"
                      : "bg-slate-50 border-slate-200 focus:border-violet-500 text-black"
                  }`}
                  required
                ></textarea>

                <button
                  type="submit"
                  disabled={submissionStatus === "sending"}
                  className={`w-full py-3 rounded-xl text-white font-bold tracking-tight text-sm transition-all duration-300 shadow-lg ${
                    submissionStatus === "sending" ? "bg-neutral-700 cursor-not-allowed opacity-50" :
                    submissionStatus === "success" ? "bg-emerald-600 shadow-emerald-500/20" :
                    submissionStatus === "error" ? "bg-rose-600 shadow-rose-500/20" :
                    "bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 hover:opacity-90 shadow-blue-500/10"
                  }`}
                >
                  {submissionStatus === "idle" && "Dispatch Transmission"}
                  {submissionStatus === "sending" && "Connecting Infrastructure..."}
                  {submissionStatus === "success" && "Transmission Received ✓"}
                  {submissionStatus === "error" && "Pipeline Error. Try Again."}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FIXED & UPGRADED: Professional Footer Layer */}
      <footer className={`border-t pt-16 pb-8 px-6 transition-colors duration-500 ${
        darkMode ? "border-neutral-900 bg-neutral-950/40" : "border-slate-200 bg-slate-100/60"
      }`}>
        <div className="max-w-5xl mx-auto">
          
          {/* Top Multi-Column Structural Grid Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 pb-12 items-start">
            
            {/* Column 1: Brand & Identity summary statement */}
            <div className="space-y-3">
              <h3 className="text-lg font-black tracking-tighter uppercase">
                Medhin<span className="text-cyan-400">.</span>
              </h3>
              <p className={`text-xs leading-relaxed max-w-xs ${darkMode ? "text-neutral-400" : "text-slate-500"}`}>
                Developing production-grade digital assets, setting up automation pipelines, and modeling algorithmic solutions for complex full-stack web platforms.
              </p>
            </div>

            {/* Column 2: Quick Modular Navigation Anchors */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold tracking-wide uppercase opacity-80">Navigation</h4>
              <ul className="space-y-2 text-xs font-medium">
                <li><a href="#home" className="hover:text-cyan-400 transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-cyan-400 transition-colors">About</a></li>
                <li><a href="#skills" className="hover:text-cyan-400 transition-colors">Journey</a></li>
                <li><a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a></li>
              </ul>
            </div>

            {/* Column 3: Contact Channels & Profiles */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold tracking-wide uppercase opacity-80">Contact & Nodes</h4>
              <ul className={`space-y-2 text-xs ${darkMode ? "text-neutral-400" : "text-slate-600"}`}>
                <li className="flex items-center gap-2">
                  <span className="text-cyan-400">📧</span> medhinbenti1@gmail.com
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-cyan-400">📍</span> Adama, Ethiopia
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-cyan-400">🎓</span> ASTU CSE Faculty
                </li>
              </ul>
              
             
              {/* Social Redirection Ecosystem Inline */}
              <div className="flex items-center gap-4 pt-2">
  {/* GitHub Link */}
  <a
    href="https://github.com/B-Medhin"
    target="_blank"
    rel="noopener noreferrer"
    title="Review Source Code"
    className={`w-8 h-8 flex items-center justify-center rounded-lg border transition-all duration-300 group ${
      darkMode 
        ? "border-neutral-900 bg-neutral-900/50 hover:border-cyan-400/50 text-neutral-400 hover:text-cyan-400" 
        : "border-slate-200 bg-white hover:border-violet-500/50 text-slate-500 hover:text-violet-600 shadow-sm"
    }`}
  >
    <svg className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-.341-3.508-.833-.078-.2-.318-.828-.543-.953-.185-.1-.445-.34-.008-.348.415-.008.709.383.807.54 1.472 2.477 4.148 1.77 5.162 1.354.148-1.066.574-1.77 1.047-2.179-3.647-.412-7.471-1.825-7.471-8.106 0-1.79.64-3.254 1.69-4.398-.17-.415-.732-2.086.16-4.337 0 0 1.38-.44 4.516 1.685 1.31-.363 2.713-.542 4.104-.549 1.391.007 2.794.186 4.104.55 3.129-2.133 4.507-1.686 4.507-1.686.896 2.25.334 3.922.164 4.337 1.05 1.144 1.686 2.604 1.686 4.398 0 6.297-3.83 7.688-7.485 8.09.588.508 1.115 1.507 1.115 3.038 0 2.192-.02 3.961-.02 4.499 0 .267.18.577.688.479C19.138 20.16 22 16.415 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  </a>

  {/* LinkedIn Link */}
  <a
    href="https://linkedin.com/in/YOUR_LINKEDIN_USERNAME" // Remember to replace this with your actual LinkedIn handle
    target="_blank"
    rel="noopener noreferrer"
    title="Connect on LinkedIn"
    className={`w-8 h-8 flex items-center justify-center rounded-lg border transition-all duration-300 group ${
      darkMode 
        ? "border-neutral-900 bg-neutral-900/50 hover:border-cyan-400/50 text-neutral-400 hover:text-cyan-400" 
        : "border-slate-200 bg-white hover:border-violet-500/50 text-slate-500 hover:text-violet-600 shadow-sm"
    }`}
  >
    <svg className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
    </svg>
  </a>
              </div>
            </div>

          </div>

          {/* Bottom Divider and Perfectly Centered Copyright Alignment */}
          <div className={`pt-6 border-t text-center ${darkMode ? "border-neutral-900/60" : "border-slate-200"}`}>
            <p className="text-xs tracking-wide font-medium opacity-60">
              &copy; 2026 Medhin Benti. Built for next-gen performance. All rights reserved.
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
}
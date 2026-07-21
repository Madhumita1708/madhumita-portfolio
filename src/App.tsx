/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  motion, 
  AnimatePresence 
} from "motion/react";
import { 
  Code, 
  Cpu, 
  Cloud, 
  Database, 
  Award, 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  ExternalLink, 
  Sun, 
  Moon, 
  FileText, 
  Terminal, 
  CheckCircle, 
  ChevronRight, 
  Calendar, 
  Briefcase, 
  Send, 
  Sparkles,
  Search,
  BookOpen,
  X,
  Plus
} from "lucide-react";

import { 
  PERSONAL_INFO, 
  SKILL_CATEGORIES, 
  PROJECTS, 
  EXPERIENCES, 
  CERTIFICATIONS, 
  Project, 
  Certification 
} from "./data";

// Custom Typing Effect Component
export function TypingEffect({ words }: { words: string[] }) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const activeWord = words[currentWordIndex];
    const typingSpeed = isDeleting ? 25 : 60;

    if (!isDeleting && currentText === activeWord) {
      timer = setTimeout(() => setIsDeleting(true), 2500);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    } else {
      timer = setTimeout(() => {
        setCurrentText((prev) =>
          isDeleting
            ? activeWord.substring(0, prev.length - 1)
            : activeWord.substring(0, prev.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words]);

  return (
    <span className="relative">
      <span className="bg-gradient-to-r from-[#8E79DF] via-[#10B981] to-[#FF8A00] dark:from-[#A894FF] dark:via-[#34D399] dark:to-[#FFA033] bg-clip-text text-transparent font-bold">
        {currentText}
      </span>
      <span className="inline-block w-[3px] h-[1.1em] bg-[#2E2A38] dark:bg-[#FFFBF7] ml-1 align-middle animate-pulse" />
    </span>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [selectedProjectCategory, setSelectedProjectCategory] = useState<string>("All");
  const [selectedCertCategory, setSelectedCertCategory] = useState<string>("All");
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  
  // Contact Form State
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formErrors, setFormErrors] = useState({ name: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent">("idle");

  // Load theme preference on mount
  useEffect(() => {
    const isDark = localStorage.getItem("theme") === "dark";
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  // Toggle Dark Mode
  const toggleDarkMode = () => {
    const nextMode = !darkMode;
    setDarkMode(nextMode);
    if (nextMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  // Filter Projects
  const filteredProjects = selectedProjectCategory === "All"
    ? PROJECTS
    : PROJECTS.filter(p => p.category.includes(selectedProjectCategory) || p.tags.some(t => t.includes(selectedProjectCategory)));

  const projectCategories = ["All", "AI/ML", "IoT", "AR", "Hardware", "Web"];

  // Filter Certifications
  const certCategories = ["All", "Oracle", "AWS", "AI & Data", "Coding", "Security & Core"];
  const filteredCertifications = selectedCertCategory === "All"
    ? CERTIFICATIONS
    : CERTIFICATIONS.filter(c => c.category === selectedCertCategory);

  // Form Validation
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | React.TextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error as user types
    if (name === "name") {
      setFormErrors(prev => ({ ...prev, name: value.trim().length >= 2 ? "" : "Name must be at least 2 characters." }));
    }
    if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      setFormErrors(prev => ({ ...prev, email: emailRegex.test(value) ? "" : "Please enter a valid email address." }));
    }
    if (name === "message") {
      setFormErrors(prev => ({ ...prev, message: value.trim().length >= 10 ? "" : "Message must be at least 10 characters." }));
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Final check
    const errors = {
      name: formData.name.trim().length >= 2 ? "" : "Name must be at least 2 characters.",
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) ? "" : "Please enter a valid email address.",
      message: formData.message.trim().length >= 10 ? "" : "Message must be at least 10 characters."
    };

    setFormErrors(errors);

    if (!errors.name && !errors.email && !errors.message) {
      setFormStatus("sending");
      
      // Simulate real-time API call
      setTimeout(() => {
        setFormStatus("sent");
        setFormData({ name: "", email: "", message: "" });
        
        // Reset status back to idle after a few seconds
        setTimeout(() => setFormStatus("idle"), 5000);
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFBF7] dark:bg-[#14111A] text-[#2E2A38] dark:text-[#FFFBF7] font-sans antialiased selection:bg-[#C9B8FF]/50 selection:text-[#2E2A38] transition-colors duration-500 overflow-x-hidden relative">
      
      {/* 1. DRIFTING PASTEL AURORA BACKGROUND (MESH) */}
      <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none">
        {/* Light Mode Blobs */}
        <div className="absolute inset-0 block dark:hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#C9B8FF]/20 blur-[120px] animate-drift-1" />
          <div className="absolute top-[30%] right-[-10%] w-[55vw] h-[55vw] rounded-full bg-[#B8F2E6]/25 blur-[150px] animate-drift-2" />
          <div className="absolute bottom-[-10%] left-[10%] w-[50vw] h-[50vw] rounded-full bg-[#FFD9B3]/20 blur-[130px] animate-drift-3" />
          <div className="absolute top-[15%] left-[35%] w-[40vw] h-[40vw] rounded-full bg-[#FFC2D6]/15 blur-[110px] animate-drift-1" />
        </div>
        {/* Dark Mode Blobs (Pastel Twilight) */}
        <div className="absolute inset-0 hidden dark:block">
          <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#3F2E7A]/25 blur-[130px] animate-drift-1" />
          <div className="absolute top-[30%] right-[-10%] w-[55vw] h-[55vw] rounded-full bg-[#13493E]/20 blur-[160px] animate-drift-2" />
          <div className="absolute bottom-[-10%] left-[10%] w-[50vw] h-[50vw] rounded-full bg-[#61330A]/20 blur-[140px] animate-drift-3" />
          <div className="absolute top-[15%] left-[35%] w-[40vw] h-[40vw] rounded-full bg-[#5C1126]/20 blur-[120px] animate-drift-1" />
        </div>
      </div>

      {/* 2. STICKY NAVIGATION BAR */}
      <header className="sticky top-0 z-40 w-full transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="glass-panel rounded-full px-6 py-3 flex items-center justify-between shadow-sm transition-all duration-300">
            {/* Logo Signature */}
            <a href="#hero" className="flex items-center space-x-2 group">
              <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#C9B8FF] to-[#FFC2D6] flex items-center justify-center font-bold text-sm text-[#2E2A38] shadow-sm transform transition-transform group-hover:rotate-12">
                M
              </span>
              <span className="font-display font-semibold text-lg tracking-tight bg-gradient-to-r from-[#2E2A38] to-[#5D556E] dark:from-[#FFFBF7] dark:to-[#D5CDE2] bg-clip-text text-transparent">
                {PERSONAL_INFO.name}
              </span>
            </a>

            {/* Nav Links - Desktop */}
            <div className="hidden md:flex items-center space-x-6 text-sm font-medium">
              <a href="#about" className="hover:text-[#8E79DF] dark:hover:text-[#C9B8FF] transition-colors">About</a>
              <a href="#skills" className="hover:text-[#8E79DF] dark:hover:text-[#C9B8FF] transition-colors">Skills</a>
              <a href="#projects" className="hover:text-[#8E79DF] dark:hover:text-[#C9B8FF] transition-colors">Projects</a>
              <a href="#experience" className="hover:text-[#8E79DF] dark:hover:text-[#C9B8FF] transition-colors">Experience</a>
              <a href="#certifications" className="hover:text-[#8E79DF] dark:hover:text-[#C9B8FF] transition-colors">Certifications</a>
              <a href="#contact" className="hover:text-[#8E79DF] dark:hover:text-[#C9B8FF] transition-colors">Contact</a>
            </div>

            {/* Actions: Theme toggle + Resume button */}
            <div className="flex items-center space-x-3">
              {/* Theme Toggle Button */}
              <button 
                onClick={toggleDarkMode}
                className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-all text-[#2E2A38] dark:text-[#FFFBF7]"
                aria-label="Toggle light/dark theme"
                id="theme-toggle-btn"
              >
                {darkMode ? <Sun size={19} className="text-amber-300" /> : <Moon size={19} className="text-indigo-600" />}
              </button>

              {/* Download Resume Quick View */}
              <button
                onClick={() => setIsResumeOpen(true)}
                className="hidden sm:flex items-center space-x-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#C9B8FF]/20 text-[#4C3B8A] dark:bg-[#C9B8FF]/10 dark:text-[#E2DCFF] border border-[#C9B8FF]/30 hover:bg-[#C9B8FF]/35 transition-all shadow-sm"
                id="nav-resume-btn"
              >
                <FileText size={14} />
                <span>Resume</span>
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* 3. HERO SECTION */}
      <section id="hero" className="relative min-h-[90vh] flex items-center pt-8 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
              <div className="inline-flex self-center lg:self-start items-center space-x-2 px-3 py-1.5 rounded-full bg-[#B8F2E6]/30 dark:bg-[#13493E]/30 text-[#1C5E51] dark:text-[#CFFFF6] border border-[#B8F2E6]/50 dark:border-[#13493E]/50 text-xs font-medium mb-6 animate-fade-in shadow-xs">
                <Sparkles size={13} className="animate-pulse" />
                <span>Available for Tech Opportunities</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#2E2A38] dark:text-white leading-[1.1] mb-6">
                Hi, I'm <span className="bg-gradient-to-r from-[#8E79DF] via-[#FF8A00] to-[#FFC2D6] bg-clip-text text-transparent">{PERSONAL_INFO.name}</span>
                <br />
                <span className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#5D556E] dark:text-[#D5CDE2] block mt-4">
                  I specialize in{" "}
                  <div className="inline-block min-w-[280px]">
                    <TypingEffect words={PERSONAL_INFO.roles} />
                  </div>
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#5D556E] dark:text-[#C7C2D3] max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed font-normal">
                {PERSONAL_INFO.bio}
              </p>

              {/* Call to Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a
                  href="#projects"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full text-sm font-semibold bg-gradient-to-r from-[#C9B8FF] to-[#FFC2D6] text-[#2E2A38] hover:from-[#B8F2E6] hover:to-[#BFE1FF] shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all text-center"
                >
                  View My Work
                </a>
                <button
                  onClick={() => setIsResumeOpen(true)}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full text-sm font-semibold glass-panel text-[#2E2A38] dark:text-[#FFFBF7] hover:bg-black/5 dark:hover:bg-white/5 border border-black/10 dark:border-white/10 flex items-center justify-center space-x-2 transition-all shadow-sm"
                >
                  <FileText size={16} />
                  <span>Download Resume</span>
                </button>
              </div>

              {/* Micro specs bullet row */}
              <div className="mt-12 pt-8 border-t border-[#2E2A38]/10 dark:border-white/10 flex flex-wrap items-center justify-center lg:justify-start gap-y-4 gap-x-8 text-xs font-medium text-[#5D556E] dark:text-[#C7C2D3]">
                <div className="flex items-center space-x-1.5">
                  <Award size={14} className="text-[#8E79DF]" />
                  <span>IEEE Best Coordinator Award</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <CheckCircle size={14} className="text-[#10B981]" />
                  <span>B.Tech CGPA: 8.07</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <MapPin size={14} className="text-[#FF8A00]" />
                  <span>Chennai, Tamil Nadu</span>
                </div>
              </div>
            </div>

            {/* Right Illustration Column */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-72 h-72 sm:w-85 sm:h-85 lg:w-96 lg:h-96">
                
                {/* Spinning Pastel Rings */}
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#C9B8FF]/40 dark:border-[#C9B8FF]/25 animate-[spin_40s_linear_infinite]" />
                <div className="absolute inset-4 rounded-full border border-dotted border-[#FFC2D6]/40 dark:border-[#FFC2D6]/25 animate-[spin_20s_linear_infinite_reverse]" />
                
                {/* Floating Orbit Blobs */}
                <div className="absolute top-[10%] right-[10%] w-10 h-10 rounded-full bg-[#B8F2E6] dark:bg-[#1C5E51] blur-xs animate-[bounce_6s_infinite]" />
                <div className="absolute bottom-[15%] left-[5%] w-12 h-12 rounded-full bg-[#FFD9B3] dark:bg-[#7A4515] blur-xs animate-[bounce_8s_infinite_1s]" />
                <div className="absolute top-[60%] right-[5%] w-8 h-8 rounded-full bg-[#C9B8FF] dark:bg-[#4C3B8A] blur-xs animate-[bounce_5s_infinite_2s]" />

                {/* Central Futuristic Glass Card */}
                <div className="absolute inset-12 glass-panel rounded-3xl flex flex-col justify-between p-6 sm:p-8 shadow-md border border-white/40 dark:border-white/10 backdrop-blur-md transform hover:scale-102 transition-all">
                  <div className="flex justify-between items-start">
                    <span className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#C9B8FF] to-[#BFE1FF] flex items-center justify-center text-xl font-bold text-[#2E2A38]">
                      M
                    </span>
                    <div className="flex space-x-1.5 text-xs text-[#5D556E] dark:text-[#C7C2D3]">
                      <span className="px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/10">v2.0</span>
                      <span className="px-2 py-0.5 rounded-full bg-[#B8F2E6]/30 text-[#1C5E51] dark:text-[#CFFFF6]">Online</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="text-xs font-mono text-[#8E79DF] dark:text-[#C9B8FF]">madhumita_ul_v2.sh</div>
                    <div className="font-display font-semibold text-lg sm:text-xl text-[#2E2A38] dark:text-white leading-tight">
                      Empowering technology, designing solutions.
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="px-2 py-0.5 rounded bg-[#C9B8FF]/20 text-[#4C3B8A] dark:text-[#E2DCFF] text-[10px] font-mono">React</span>
                      <span className="px-2 py-0.5 rounded bg-[#B8F2E6]/20 text-[#1C5E51] dark:text-[#CFFFF6] text-[10px] font-mono">IoT</span>
                      <span className="px-2 py-0.5 rounded bg-[#FFD9B3]/20 text-[#7A4515] dark:text-[#FFEAD6] text-[10px] font-mono">ML</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-black/5 dark:border-white/5 pt-3 text-xs font-mono text-[#5D556E] dark:text-[#C7C2D3]">
                    <span>Status</span>
                    <span className="flex items-center space-x-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>Ready to Deploy</span>
                    </span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. ABOUT ME */}
      <section id="about" className="py-20 border-t border-[#2E2A38]/5 dark:border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-[#8E79DF] dark:text-[#C9B8FF] uppercase">Introduction</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2E2A38] dark:text-white mt-2">
              My Core Purpose & Passions
            </h2>
            <div className="w-12 h-1 bg-gradient-to-r from-[#C9B8FF] to-[#FFC2D6] mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-12">
            
            {/* Glass Narrative Bio */}
            <div className="lg:col-span-7 glass-panel rounded-3xl p-8 sm:p-10 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-display font-semibold text-2xl text-[#2E2A38] dark:text-white mb-6">
                  Designing User-Centric & AI-First Digital Products
                </h3>
                <div className="space-y-4 text-base text-[#5D556E] dark:text-[#C7C2D3] leading-relaxed">
                  <p>
                    I am a highly motivated <strong>B.Tech Information Technology Graduate</strong> from <strong>Panimalar Engineering College</strong>. Throughout my academic career and hands-on builds, I have focused on designing user-centric interfaces for web and mobile platforms, crafting AI-first product experiences, and building robust modern architectures.
                  </p>
                  <p>
                    My passion lies in <strong>transforming complex ideas into simple, intuitive, and engaging workflows</strong>. I enjoy understanding deep user needs, identifying everyday pain points, and creating smart digital solutions that are not only visually compelling but also deeply practical and easy to use.
                  </p>
                  <p>
                    I thrive in collaborative, high-energy environments, working closely with product managers, UX designers, and engineering teams to turn strategic ideas into real-world products. I am constantly experimenting with cutting-edge AI integrations to build smarter, faster user interfaces that create genuine value.
                  </p>
                </div>
              </div>

              {/* Soft Quote */}
              <div className="mt-8 pt-6 border-t border-black/5 dark:border-white/5 flex items-center space-x-3">
                <span className="text-3xl text-[#C9B8FF] font-serif">“</span>
                <p className="text-xs italic text-[#5D556E] dark:text-[#C7C2D3] font-mono">
                  Great design is more than aesthetics—it is about understanding people and delivering experiences that users genuinely enjoy.
                </p>
              </div>
            </div>

            {/* Quick Metrics & College Bento Panel */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              
              {/* College Card */}
              <div className="glass-panel rounded-3xl p-6 shadow-xs border-[#B8F2E6]/30 bg-[#B8F2E6]/5">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#B8F2E6]/30 dark:bg-[#1C5E51]/30 flex items-center justify-center text-[#1C5E51] dark:text-[#CFFFF6] shrink-0">
                    <BookOpen size={22} />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[#1C5E51] dark:text-[#CFFFF6] uppercase tracking-wide">Education</span>
                    <h4 className="font-display font-bold text-lg text-[#2E2A38] dark:text-white mt-1">
                      {PERSONAL_INFO.education.degree}
                    </h4>
                    <p className="text-sm text-[#5D556E] dark:text-[#C7C2D3] mt-1">{PERSONAL_INFO.education.institution}</p>
                    <p className="text-xs text-[#5D556E] dark:text-[#C7C2D3] mt-1">{PERSONAL_INFO.education.period}</p>
                  </div>
                </div>
              </div>

              {/* Award Card */}
              <div className="glass-panel rounded-3xl p-6 shadow-xs border-[#FFC2D6]/30 bg-[#FFC2D6]/5">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#FFC2D6]/30 dark:bg-[#5C1126]/30 flex items-center justify-center text-[#7A1E37] dark:text-[#FFC2D6] shrink-0">
                    <Award size={22} />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[#7A1E37] dark:text-[#FFC2D6] uppercase tracking-wide">Distinction</span>
                    <h4 className="font-display font-bold text-lg text-[#2E2A38] dark:text-white mt-1">
                      Best Coordinator
                    </h4>
                    <p className="text-sm text-[#5D556E] dark:text-[#C7C2D3] mt-1">IEEE Student Branch, Chennai</p>
                    <p className="text-xs text-[#5D556E] dark:text-[#C7C2D3] mt-1">Acknowledged for leadership & initiative</p>
                  </div>
                </div>
              </div>

              {/* Stat Indicator (Dual grid) */}
              <div className="grid grid-cols-2 gap-4">
                <div className="glass-panel rounded-3xl p-5 text-center bg-[#C9B8FF]/5 border-[#C9B8FF]/20">
                  <span className="text-3xl sm:text-4xl font-extrabold font-display bg-gradient-to-r from-[#8E79DF] to-[#C9B8FF] bg-clip-text text-transparent">8.07</span>
                  <p className="text-xs font-medium text-[#5D556E] dark:text-[#C7C2D3] mt-1">Cumulative CGPA</p>
                </div>
                <div className="glass-panel rounded-3xl p-5 text-center bg-[#FFD9B3]/5 border-[#FFD9B3]/20">
                  <span className="text-3xl sm:text-4xl font-extrabold font-display bg-gradient-to-r from-[#FF8A00] to-[#FFD9B3] bg-clip-text text-transparent">15+</span>
                  <p className="text-xs font-medium text-[#5D556E] dark:text-[#C7C2D3] mt-1">Certifications</p>
                </div>
              </div>

            </div>

          </div>

          {/* New Passions / Product Philosophy Row */}
          <div className="mt-16 border-t border-[#2E2A38]/5 dark:border-white/5 pt-16">
            <h3 className="font-display font-semibold text-xl text-[#2E2A38] dark:text-white mb-8 text-center sm:text-left">
              What I am Passionate About
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PERSONAL_INFO.passions && PERSONAL_INFO.passions.map((passion, index) => {
                let passionIcon = <Sparkles size={18} />;
                if (index === 0) passionIcon = <Cpu size={18} />;
                if (index === 2) passionIcon = <Briefcase size={18} />;
                
                return (
                  <div 
                    key={passion.title}
                    className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xs border border-[#2E2A38]/5 dark:border-white/5 bg-[#FFFBF7]/10 dark:bg-black/5 hover:-translate-y-1 transition-all duration-300"
                  >
                    <div>
                      <div className="flex items-center space-x-3 mb-4">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${passion.accent}`}>
                          {passionIcon}
                        </div>
                        <h4 className="font-display font-bold text-base text-[#2E2A38] dark:text-white">
                          {passion.title}
                        </h4>
                      </div>
                      <p className="text-sm text-[#5D556E] dark:text-[#C7C2D3] leading-relaxed">
                        {passion.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* 5. SKILLS BENTO BOX GRID */}
      <section id="skills" className="py-20 border-t border-[#2E2A38]/5 dark:border-white/5 bg-[#FFFBF7]/40 dark:bg-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-[#8E79DF] dark:text-[#C9B8FF] uppercase">Proficiencies</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2E2A38] dark:text-white mt-2">
              Skills Bento Box
            </h2>
            <div className="w-12 h-1 bg-gradient-to-r from-[#FFD9B3] to-[#B8F2E6] mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {SKILL_CATEGORIES.map((category, index) => {
              // Get category icon
              let categoryIcon = <Code size={20} />;
              if (index === 1) categoryIcon = <Cloud size={20} />;
              if (index === 2) categoryIcon = <Database size={20} />;

              return (
                <div 
                  key={category.title}
                  className={`glass-panel border rounded-3xl p-8 flex flex-col justify-between shadow-xs transition-all duration-300 transform hover:-translate-y-1.5 hover:shadow-md ${category.borderColor}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="font-display font-semibold text-xl text-[#2E2A38] dark:text-white">
                        {category.title}
                      </h3>
                      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${category.bgColor} ${category.textColor} border border-current/25`}>
                        {categoryIcon}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span 
                          key={skill}
                          className={`px-3 py-1.5 rounded-xl font-mono text-xs font-semibold ${category.bgColor} ${category.textColor} transition-all duration-300 hover:scale-105`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-black/5 dark:border-white/5 flex items-center justify-between text-[11px] font-mono text-[#5D556E] dark:text-[#C7C2D3]">
                    <span>Category {index + 1} of 3</span>
                    <span>Ready</span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 6. FEATURED PROJECTS (IMMERSIVE CARDS) */}
      <section id="projects" className="py-20 border-t border-[#2E2A38]/5 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-widest text-[#8E79DF] dark:text-[#C9B8FF] uppercase">Showcase</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2E2A38] dark:text-white mt-2">
              Featured Innovations
            </h2>
            <div className="w-12 h-1 bg-gradient-to-r from-[#BFE1FF] to-[#C9B8FF] mx-auto mt-4 rounded-full" />
          </div>

          {/* Project Filtering UI */}
          <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedProjectCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs font-semibold border transition-all duration-300 ${
                  selectedProjectCategory === cat
                    ? "bg-[#C9B8FF] text-[#2E2A38] border-[#C9B8FF] shadow-sm font-bold"
                    : "glass-panel border-black/5 dark:border-white/5 hover:bg-black/5 dark:hover:bg-white/5 text-[#5D556E] dark:text-[#C7C2D3]"
                }`}
                id={`project-filter-${cat.toLowerCase().replace(" ", "-")}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Project Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => {
                // Assign beautiful glowing border and tag accents
                let cardGlow = "hover:shadow-[0_15px_30px_rgba(201,184,255,0.25)]";
                let icon = <Cpu size={20} className="text-[#8E79DF]" />;
                let categoryBg = "bg-[#C9B8FF]/20 text-[#4C3B8A] dark:text-[#E2DCFF]";

                if (idx === 1) {
                  cardGlow = "hover:shadow-[0_15px_30px_rgba(184,242,230,0.25)]";
                  icon = <Sparkles size={20} className="text-[#10B981]" />;
                  categoryBg = "bg-[#B8F2E6]/20 text-[#1C5E51] dark:text-[#CFFFF6]";
                } else if (idx === 2) {
                  cardGlow = "hover:shadow-[0_15px_30px_rgba(255,217,179,0.25)]";
                  icon = <Code size={20} className="text-[#FF8A00]" />;
                  categoryBg = "bg-[#FFD9B3]/20 text-[#7A4515] dark:text-[#FFEAD6]";
                } else if (idx === 3) {
                  cardGlow = "hover:shadow-[0_15px_30px_rgba(255,194,214,0.25)]";
                  icon = <Terminal size={20} className="text-[#FF5C8A]" />;
                  categoryBg = "bg-[#FFC2D6]/20 text-[#7A1E37] dark:text-[#FFC2D6]";
                }

                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className={`glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-2 ${cardGlow}`}
                  >
                    <div>
                      {/* Top Meta info */}
                      <div className="flex items-center justify-between mb-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${categoryBg}`}>
                          {project.category}
                        </span>
                        <div className="p-2 rounded-xl bg-black/5 dark:bg-white/10 shrink-0">
                          {icon}
                        </div>
                      </div>

                      {/* Headings */}
                      <h3 className="font-display font-bold text-2xl text-[#2E2A38] dark:text-white mb-1 group-hover:text-[#8E79DF]">
                        {project.title}
                      </h3>
                      <p className="text-xs font-semibold text-[#8E79DF] dark:text-[#C9B8FF] mb-4">
                        {project.subtitle}
                      </p>

                      {/* Description */}
                      <p className="text-sm text-[#5D556E] dark:text-[#C7C2D3] leading-relaxed mb-6">
                        {project.description}
                      </p>
                    </div>

                    {/* Tech Tags */}
                    <div>
                      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-black/5 dark:border-white/5">
                        {project.tags.map(tag => (
                          <span 
                            key={tag}
                            className="px-2.5 py-1 rounded-lg bg-black/5 dark:bg-white/10 text-[#5D556E] dark:text-[#C7C2D3] text-[10px] font-mono font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* 7. EXPERIENCE & INTERNSHIPS (INTERACTIVE TIMELINE) */}
      <section id="experience" className="py-20 border-t border-[#2E2A38]/5 dark:border-white/5 bg-[#FFFBF7]/40 dark:bg-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-[#8E79DF] dark:text-[#C9B8FF] uppercase">Milestones</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2E2A38] dark:text-white mt-2">
              Career Exploration Timeline
            </h2>
            <div className="w-12 h-1 bg-gradient-to-r from-[#FFC2D6] to-[#FFD9B3] mx-auto mt-4 rounded-full" />
          </div>

          <div className="relative max-w-3xl mx-auto pl-6 sm:pl-10 before:absolute before:left-0 before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-[#C9B8FF] before:via-[#B8F2E6] before:to-[#FFD9B3]">
            {EXPERIENCES.map((exp, idx) => {
              // Accent configurations
              let borderAccent = "border-[#C9B8FF]/40";
              let dotBg = "bg-[#C9B8FF]";
              if (idx === 1) {
                borderAccent = "border-[#B8F2E6]/40";
                dotBg = "bg-[#B8F2E6]";
              } else if (idx === 2) {
                borderAccent = "border-[#FFD9B3]/40";
                dotBg = "bg-[#FFD9B3]";
              }

              return (
                <div key={exp.id} className="relative mb-12 last:mb-0 group">
                  {/* Timeline bullet dot */}
                  <div className={`absolute -left-[31px] sm:-left-[47px] top-1.5 w-4.5 h-4.5 rounded-full ${dotBg} border-4 border-[#FFFBF7] dark:border-[#14111A] shadow-sm transform group-hover:scale-130 transition-transform`} />

                  {/* Experience Card */}
                  <div className={`glass-panel rounded-3xl p-6 sm:p-8 shadow-xs border ${borderAccent} transform transition-all duration-300 group-hover:-translate-x-1 hover:shadow-md`}>
                    
                    {/* Header Row */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                      <div>
                        <h3 className="font-display font-bold text-xl text-[#2E2A38] dark:text-white">
                          {exp.role}
                        </h3>
                        <span className="text-sm font-semibold text-[#8E79DF] dark:text-[#C9B8FF]">
                          {exp.company}
                        </span>
                      </div>
                      
                      {/* Period Badge */}
                      <span className="inline-flex items-center space-x-1 self-start sm:self-center px-3 py-1 rounded-full bg-black/5 dark:bg-white/10 text-xs font-medium text-[#5D556E] dark:text-[#C7C2D3]">
                        <Calendar size={12} className="mr-1 shrink-0" />
                        <span>{exp.period}</span>
                      </span>
                    </div>

                    {/* Description Paragraph */}
                    <p className="text-sm text-[#5D556E] dark:text-[#C7C2D3] leading-relaxed mb-6">
                      {exp.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {exp.tags.map(tag => (
                        <span 
                          key={tag}
                          className="px-2.5 py-1 rounded-lg bg-black/5 dark:bg-white/10 text-xs font-mono font-medium text-[#5D556E] dark:text-[#C7C2D3]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 8. CERTIFICATIONS ARSENAL (TAB-FILTERED INTERACTIVE GRID) */}
      <section id="certifications" className="py-20 border-t border-[#2E2A38]/5 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-widest text-[#8E79DF] dark:text-[#C9B8FF] uppercase">Accreditation</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2E2A38] dark:text-white mt-2">
              Certifications Arsenal
            </h2>
            <div className="w-12 h-1 bg-gradient-to-r from-[#C9B8FF] to-[#B8F2E6] mx-auto mt-4 rounded-full" />
          </div>

          {/* Interactive Categories switcher */}
          <div className="flex flex-wrap justify-center gap-2 mb-10 max-w-4xl mx-auto">
            {certCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCertCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-300 ${
                  selectedCertCategory === cat
                    ? "bg-[#C9B8FF] text-[#2E2A38] border-[#C9B8FF] font-bold shadow-xs"
                    : "glass-panel border-black/5 dark:border-white/5 hover:bg-black/5 dark:hover:bg-white/5 text-[#5D556E] dark:text-[#C7C2D3]"
                }`}
                id={`cert-category-${cat.toLowerCase().replace("& ", "").replace(" ", "-")}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid Layout for Certifications */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {filteredCertifications.map((cert) => (
                <motion.div
                  key={cert.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="glass-panel border-black/5 dark:border-white/5 hover:border-black/10 dark:hover:border-white/10 rounded-2xl p-5 flex flex-col justify-between shadow-xs hover:shadow-sm transform hover:-translate-y-1 transition-all"
                >
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase border ${cert.badgeColor}`}>
                        {cert.issuer}
                      </span>
                      <Award size={16} className="text-[#8E79DF]/60" />
                    </div>

                    <h4 className="font-display font-semibold text-sm sm:text-base text-[#2E2A38] dark:text-white leading-snug">
                      {cert.title}
                    </h4>
                  </div>

                  <div className="mt-4 pt-3 border-t border-black/5 dark:border-white/5 flex items-center justify-between text-[10px] font-mono text-[#5D556E] dark:text-[#C7C2D3]">
                    <span>Category: {cert.category}</span>
                    <span className="text-[#10B981] flex items-center space-x-1">
                      <CheckCircle size={10} />
                      <span>Verified</span>
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* 9. CONTACT FORM & SLEEK FOOTER */}
      <section id="contact" className="py-20 border-t border-[#2E2A38]/5 dark:border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Column: Info Card */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold tracking-widest text-[#8E79DF] dark:text-[#C9B8FF] uppercase">Get In Touch</span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2E2A38] dark:text-white mt-2 mb-6">
                  Let's Build Something Together
                </h2>
                
                <p className="text-sm sm:text-base text-[#5D556E] dark:text-[#C7C2D3] leading-relaxed mb-8">
                  Whether you have an interesting full-time opportunity, project collaboration proposal, or simply want to chat about AI/ML, IoT devices, or AWS cloud setups, feel free to drop me a line!
                </p>

                {/* Direct Contact Details */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-3.5 group">
                    <div className="w-10 h-10 rounded-2xl bg-[#C9B8FF]/20 text-[#4C3B8A] dark:text-[#E2DCFF] flex items-center justify-center border border-[#C9B8FF]/30 shrink-0 transform transition-transform group-hover:scale-110">
                      <Mail size={16} />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono font-medium text-[#5D556E] dark:text-[#C7C2D3] uppercase tracking-wider block">Email Me</span>
                      <a href={`mailto:${PERSONAL_INFO.email}`} className="text-sm font-semibold hover:text-[#8E79DF] dark:hover:text-[#C9B8FF] transition-colors">
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3.5 group">
                    <div className="w-10 h-10 rounded-2xl bg-[#B8F2E6]/30 text-[#1C5E51] dark:text-[#CFFFF6] flex items-center justify-center border border-[#B8F2E6]/50 shrink-0 transform transition-transform group-hover:scale-110">
                      <Phone size={16} />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono font-medium text-[#5D556E] dark:text-[#C7C2D3] uppercase tracking-wider block">Call Me</span>
                      <a href={`tel:${PERSONAL_INFO.phone.replace(/ /g, "")}`} className="text-sm font-semibold hover:text-[#8E79DF] dark:hover:text-[#C9B8FF] transition-colors">
                        {PERSONAL_INFO.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3.5 group">
                    <div className="w-10 h-10 rounded-2xl bg-[#FFD9B3]/25 text-[#7A4515] dark:text-[#FFEAD6] flex items-center justify-center border border-[#FFD9B3]/40 shrink-0 transform transition-transform group-hover:scale-110">
                      <MapPin size={16} />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono font-medium text-[#5D556E] dark:text-[#C7C2D3] uppercase tracking-wider block">Location</span>
                      <span className="text-sm font-semibold text-[#2E2A38] dark:text-[#FFFBF7]">
                        {PERSONAL_INFO.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Channels inside Bento style */}
              <div className="mt-12 pt-8 border-t border-black/5 dark:border-white/5">
                <span className="text-[10px] font-mono font-medium text-[#5D556E] dark:text-[#C7C2D3] uppercase tracking-wider block mb-4">
                  Professional Channels
                </span>
                <div className="flex items-center space-x-3">
                  <a 
                    href="https://github.com/mitamaddy" 
                    target="_blank" 
                    referrerPolicy="no-referrer"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-full bg-[#C9B8FF]/10 hover:bg-[#C9B8FF]/20 border border-black/5 dark:border-white/10 flex items-center justify-center transition-all transform hover:-translate-y-1"
                    aria-label="GitHub profile link"
                  >
                    <Github size={18} />
                  </a>
                  <a 
                    href="https://linkedin.com/in/madhumita-ul" 
                    target="_blank" 
                    referrerPolicy="no-referrer"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-full bg-[#B8F2E6]/10 hover:bg-[#B8F2E6]/20 border border-black/5 dark:border-white/10 flex items-center justify-center transition-all transform hover:-translate-y-1"
                    aria-label="LinkedIn profile link"
                  >
                    <Linkedin size={18} />
                  </a>
                  <a 
                    href="https://leetcode.com/madhumita" 
                    target="_blank" 
                    referrerPolicy="no-referrer"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-full bg-[#FFD9B3]/10 hover:bg-[#FFD9B3]/20 border border-black/5 dark:border-white/10 flex items-center justify-center transition-all transform hover:-translate-y-1"
                    aria-label="LeetCode profile link"
                  >
                    <span className="font-bold text-[10px]">LC</span>
                  </a>
                  <a 
                    href="https://codechef.com/users/mita" 
                    target="_blank" 
                    referrerPolicy="no-referrer"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-full bg-[#FFC2D6]/10 hover:bg-[#FFC2D6]/20 border border-black/5 dark:border-white/10 flex items-center justify-center transition-all transform hover:-translate-y-1"
                    aria-label="CodeChef profile link"
                  >
                    <span className="font-bold text-[10px]">CC</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Dynamic Form */}
            <div className="lg:col-span-7 glass-panel rounded-3xl p-8 shadow-sm flex flex-col justify-between">
              
              <form onSubmit={handleFormSubmit} className="space-y-5" id="contact-form">
                <div>
                  <label htmlFor="name-input" className="block text-xs font-semibold text-[#5D556E] dark:text-[#C7C2D3] uppercase tracking-wider mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name-input"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className={`w-full px-4 py-3 rounded-xl bg-white/5 dark:bg-black/10 border text-sm focus:outline-none transition-all duration-300 ${
                      formErrors.name 
                        ? "border-rose-400 focus:ring-1 focus:ring-rose-400" 
                        : "border-black/10 dark:border-white/10 focus:border-[#C9B8FF] dark:focus:border-[#C9B8FF] focus:ring-1 focus:ring-[#C9B8FF]"
                    }`}
                    required
                  />
                  {formErrors.name && (
                    <span className="text-[11px] text-rose-400 font-mono mt-1.5 block">{formErrors.name}</span>
                  )}
                </div>

                <div>
                  <label htmlFor="email-input" className="block text-xs font-semibold text-[#5D556E] dark:text-[#C7C2D3] uppercase tracking-wider mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email-input"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="name@example.com"
                    className={`w-full px-4 py-3 rounded-xl bg-white/5 dark:bg-black/10 border text-sm focus:outline-none transition-all duration-300 ${
                      formErrors.email 
                        ? "border-rose-400 focus:ring-1 focus:ring-rose-400" 
                        : "border-black/10 dark:border-white/10 focus:border-[#C9B8FF] dark:focus:border-[#C9B8FF] focus:ring-1 focus:ring-[#C9B8FF]"
                    }`}
                    required
                  />
                  {formErrors.email && (
                    <span className="text-[11px] text-rose-400 font-mono mt-1.5 block">{formErrors.email}</span>
                  )}
                </div>

                <div>
                  <label htmlFor="message-input" className="block text-xs font-semibold text-[#5D556E] dark:text-[#C7C2D3] uppercase tracking-wider mb-2">
                    Your Message
                  </label>
                  <textarea
                    id="message-input"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Tell me about your project, timeline, or query..."
                    className={`w-full px-4 py-3 rounded-xl bg-white/5 dark:bg-black/10 border text-sm focus:outline-none transition-all duration-300 ${
                      formErrors.message 
                        ? "border-rose-400 focus:ring-1 focus:ring-rose-400" 
                        : "border-black/10 dark:border-white/10 focus:border-[#C9B8FF] dark:focus:border-[#C9B8FF] focus:ring-1 focus:ring-[#C9B8FF]"
                    }`}
                    required
                  />
                  {formErrors.message && (
                    <span className="text-[11px] text-rose-400 font-mono mt-1.5 block">{formErrors.message}</span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={formStatus === "sending"}
                  className="w-full py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-[#C9B8FF] to-[#FFC2D6] text-[#2E2A38] hover:shadow-md transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
                  id="form-submit-btn"
                >
                  {formStatus === "sending" ? (
                    <>
                      <div className="w-4.5 h-4.5 rounded-full border-2 border-[#2E2A38]/30 border-t-[#2E2A38] animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : formStatus === "sent" ? (
                    <>
                      <Sparkles size={16} className="text-[#FF8A00] animate-pulse" />
                      <span>Message Sent! ✨</span>
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>

              {/* Success Visual Banner */}
              {formStatus === "sent" && (
                <div className="mt-5 p-4 rounded-xl bg-[#B8F2E6]/30 text-[#1C5E51] dark:text-[#CFFFF6] border border-[#B8F2E6]/50 text-xs font-mono text-center animate-fade-in">
                  Thank you! Your message was received successfully. I'll get back to you within 24 hours.
                </div>
              )}

              <div className="mt-8 pt-4 border-t border-black/5 dark:border-white/5 flex items-center justify-between text-[10px] font-mono text-[#5D556E] dark:text-[#C7C2D3]">
                <span>No captcha required</span>
                <span>Encrypted delivery</span>
              </div>

            </div>

          </div>

          {/* Copyright terminal label */}
          <div className="mt-20 pt-8 border-t border-black/5 dark:border-white/5 text-center text-xs font-mono text-[#5D556E] dark:text-[#C7C2D3]">
            <p>© {new Date().getFullYear()} Madhumita UL. All rights reserved.</p>
            <p className="mt-1 text-[10px] opacity-75">Designed & coded with Dreamy Pastel Aurora concept.</p>
          </div>

        </div>
      </section>

      {/* 10. INTERACTIVE RESUME VIEWING MODAL */}
      <AnimatePresence>
        {isResumeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 md:p-10"
            id="resume-modal"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-[#FFFBF7] dark:bg-[#1C1726] w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border border-black/10 dark:border-white/10 flex flex-col max-h-[85vh]"
            >
              {/* Modal Sticky Header */}
              <div className="p-5 sm:p-6 border-b border-black/5 dark:border-white/5 flex items-center justify-between bg-white/50 dark:bg-black/30 backdrop-blur-md">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-[#FFC2D6]" />
                  <span className="w-3 h-3 rounded-full bg-[#B8F2E6]" />
                  <span className="w-3 h-3 rounded-full bg-[#C9B8FF]" />
                  <span className="font-display font-semibold text-sm text-[#5D556E] dark:text-[#C7C2D3] pl-2 font-mono">
                    madhumita_resume_2026.pdf
                  </span>
                </div>
                
                <button
                  onClick={() => setIsResumeOpen(false)}
                  className="p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-all text-[#5D556E] dark:text-[#C7C2D3]"
                  aria-label="Close resume modal"
                  id="close-resume-btn"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Modal Printable Content */}
              <div className="p-6 sm:p-10 overflow-y-auto space-y-8 flex-1" id="resume-printable-area">
                
                {/* CV Header */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-start pb-6 border-b border-black/5 dark:border-white/5 gap-4">
                  <div>
                    <h3 className="font-display font-extrabold text-3xl text-[#2E2A38] dark:text-white">
                      {PERSONAL_INFO.name}
                    </h3>
                    <p className="text-sm font-semibold text-[#8E79DF] dark:text-[#C9B8FF] mt-1">
                      {PERSONAL_INFO.roleShort}
                    </p>
                    <p className="text-xs text-[#5D556E] dark:text-[#C7C2D3] mt-2 flex items-center">
                      <MapPin size={11} className="mr-1" /> Chennai, Tamil Nadu, India
                    </p>
                  </div>

                  <div className="text-xs font-mono space-y-1.5 text-[#5D556E] dark:text-[#C7C2D3] md:text-right">
                    <p className="flex items-center md:justify-end gap-1.5">
                      <Mail size={12} /> {PERSONAL_INFO.email}
                    </p>
                    <p className="flex items-center md:justify-end gap-1.5">
                      <Phone size={12} /> {PERSONAL_INFO.phone}
                    </p>
                    <p className="flex items-center md:justify-end gap-1.5">
                      <Github size={12} /> github.com/mitamaddy
                    </p>
                  </div>
                </div>

                {/* Profile Narrative Summary */}
                <div>
                  <h4 className="text-xs font-bold tracking-widest text-[#8E79DF] dark:text-[#C9B8FF] uppercase mb-2">Professional Summary</h4>
                  <p className="text-xs sm:text-sm text-[#5D556E] dark:text-[#C7C2D3] leading-relaxed">
                    {PERSONAL_INFO.bio}
                  </p>
                </div>

                {/* Education section */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-3">
                    <h4 className="text-xs font-bold tracking-widest text-[#8E79DF] dark:text-[#C9B8FF] uppercase">Education</h4>
                  </div>
                  <div className="md:col-span-9">
                    <div className="p-4.5 rounded-2xl bg-black/5 dark:bg-white/5">
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <div>
                          <h5 className="font-display font-bold text-sm text-[#2E2A38] dark:text-white">
                            {PERSONAL_INFO.education.institution}
                          </h5>
                          <p className="text-xs text-[#8E79DF] dark:text-[#C9B8FF] font-medium mt-0.5">
                            {PERSONAL_INFO.education.degree}
                          </p>
                        </div>
                        <span className="text-xs font-mono bg-black/10 dark:bg-white/10 px-2 py-0.5 rounded text-[#5D556E] dark:text-[#C7C2D3]">
                          {PERSONAL_INFO.education.period}
                        </span>
                      </div>
                      <div className="mt-3 flex items-center space-x-4 text-xs font-mono text-[#5D556E] dark:text-[#C7C2D3]">
                        <span className="font-bold text-emerald-500">{PERSONAL_INFO.education.gpa}</span>
                        <span>•</span>
                        <span>{PERSONAL_INFO.education.award}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Internships Timeline */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-3">
                    <h4 className="text-xs font-bold tracking-widest text-[#8E79DF] dark:text-[#C9B8FF] uppercase">Internships</h4>
                  </div>
                  <div className="md:col-span-9 space-y-4">
                    {EXPERIENCES.map((exp) => (
                      <div key={exp.id} className="p-4.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5">
                        <div className="flex justify-between items-start flex-wrap gap-2">
                          <div>
                            <h5 className="font-display font-bold text-sm text-[#2E2A38] dark:text-white">
                              {exp.role}
                            </h5>
                            <p className="text-xs text-[#5D556E] dark:text-[#C7C2D3] font-semibold mt-0.5">
                              {exp.company}
                            </p>
                          </div>
                          <span className="text-xs font-mono bg-black/10 dark:bg-white/10 px-2 py-0.5 rounded text-[#5D556E] dark:text-[#C7C2D3]">
                            {exp.period}
                          </span>
                        </div>
                        <p className="text-xs text-[#5D556E] dark:text-[#C7C2D3] mt-2.5 leading-relaxed">
                          {exp.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Project Briefs */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-3">
                    <h4 className="text-xs font-bold tracking-widest text-[#8E79DF] dark:text-[#C9B8FF] uppercase">Featured Projects</h4>
                  </div>
                  <div className="md:col-span-9 space-y-4">
                    {PROJECTS.map((proj) => (
                      <div key={proj.id} className="p-4.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5">
                        <div className="flex justify-between items-start">
                          <div>
                            <h5 className="font-display font-bold text-sm text-[#2E2A38] dark:text-white">
                              {proj.title}
                            </h5>
                            <p className="text-[11px] font-semibold text-[#8E79DF] dark:text-[#C9B8FF] mt-0.5">
                              {proj.subtitle}
                            </p>
                          </div>
                          <span className="text-[9px] font-bold font-mono uppercase bg-[#C9B8FF]/20 text-[#4C3B8A] dark:text-[#E2DCFF] px-2 py-0.5 rounded-md">
                            {proj.category}
                          </span>
                        </div>
                        <p className="text-xs text-[#5D556E] dark:text-[#C7C2D3] mt-2 leading-relaxed">
                          {proj.description}
                        </p>
                        <div className="flex flex-wrap gap-1 mt-3">
                          {proj.tags.map(tag => (
                            <span key={tag} className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/10 text-[#5D556E] dark:text-[#C7C2D3]">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Certifications stats */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-3">
                    <h4 className="text-xs font-bold tracking-widest text-[#8E79DF] dark:text-[#C9B8FF] uppercase">Credentials Count</h4>
                  </div>
                  <div className="md:col-span-9">
                    <div className="p-4 rounded-2xl bg-[#C9B8FF]/10 text-xs text-[#5D556E] dark:text-[#C7C2D3] leading-relaxed">
                      Holds 15 verified credentials across industry leaders: 
                      <strong className="text-[#2E2A38] dark:text-white"> Oracle </strong> Cloud Infrastructure (Generative AI & Data Science), 
                      <strong className="text-[#2E2A38] dark:text-white"> AWS </strong> Developer & Practitioner, 
                      <strong className="text-[#2E2A38] dark:text-white"> ServiceNow </strong> Micro-Certification, 
                      <strong className="text-[#2E2A38] dark:text-white"> EY/Microsoft </strong> AI Skills, TCS, Infosys Machine learning paths, and 
                      <strong className="text-[#2E2A38] dark:text-white"> HackerRank Advanced SQL </strong> certifications.
                    </div>
                  </div>
                </div>

              </div>

              {/* Modal Sticky Footer Actions */}
              <div className="p-5 sm:p-6 border-t border-black/5 dark:border-white/5 bg-white/50 dark:bg-black/30 backdrop-blur-md flex items-center justify-between flex-wrap gap-3">
                <span className="text-xs font-mono text-[#5D556E] dark:text-[#C7C2D3]">
                  Double click to download or print
                </span>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => window.print()}
                    className="px-5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#C9B8FF] to-[#FFC2D6] text-[#2E2A38] hover:opacity-90 transform hover:-translate-y-0.5 transition-all"
                  >
                    Print Resume Page
                  </button>
                  <button
                    onClick={() => setIsResumeOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 text-[#5D556E] dark:text-[#C7C2D3] transition-all"
                  >
                    Close
                  </button>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

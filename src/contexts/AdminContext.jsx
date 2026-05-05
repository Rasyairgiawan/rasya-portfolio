import { createContext, useContext, useState, useEffect } from 'react';

const defaultData = {
  hero: {
    greeting: "Hello World, I am",
    name: "Moch Rasya",
    lastName: "Irgiawan",
    title: "Informatics Engineering Student • UIN Malang",
    description: "Crafting digital experiences through code. Specialized in Flutter, Laravel, and Full-Stack Development.",
    highlight1: "Flutter",
    highlight2: "Laravel",
    highlight3: "Full-Stack Development",
    button1: "VIEW PROJECTS",
    button2: "DOWNLOAD CV",
    cvLink: "/CV-Moch-Rasya-Irgiawan.pdf",
    heroMode: "3d"
  },
  about: {
    title: "About Me",
    description: "Informatics Engineering student (4th semester) at UIN Maulana Malik Ibrahim Malang with hands-on experience in developing and maintaining web and mobile applications. Skilled in UI implementation, responsive design, backend development, and Agile team collaboration.",
    educationTitle: "Informatics Engineering",
    educationDesc: "UIN Malang • 2024 - Present",
    educationGpa: "GPA: 3.73",
    experienceTitle: "Software Developer Intern",
    experienceDesc: "Jobnation.id • Nov 2025 - Mar 2026",
    experienceExtra: "Full-Stack Cohort • Dicing x DBS",
    achievement1: "Runner-Up IT Incubation Program",
    achievement2: "BNSP Certified • Coding Camp by RevoU",
    achievement3: "Scholarship Awardee Dicing x DBS",
    stat1Value: "10+", stat1Label: "Projects",
    stat2Value: "4", stat2Label: "Certifications",
    stat3Value: "3.73", stat3Label: "GPA",
    stat4Value: "2+ yrs", stat4Label: "Experience"
  },
  footer: {
    title: "GET IN TOUCH",
    email: "rasyairgi20@gmail.com",
    linkedin: "https://id.linkedin.com/in/rasyairgiawan",
    github: "https://github.com/Rasyairgiawan",
    whatsapp: "https://wa.me/6285735828392",
    copyright: "© 2026 Moch Rasya Irgiawan • Built with React & Three.js"
  }
};

const defaultArrays = {
  skills: [
    { title: "Core", icon: "⚡", skills: ["App Development", "UI Implementation", "Responsive Design", "UI Maintenance"] },
    { title: "Programming", icon: "</>", skills: ["Flutter (Dart)", "Laravel (PHP)", "JavaScript", "Java", "Python"] },
    { title: "Database", icon: "🗄️", skills: ["MySQL", "Firebase", "REST API"] },
    { title: "Tools", icon: "🛠️", skills: ["Git/GitHub", "Trello", "Figma", "Agile/Scrum"] }
  ],
  projects: [
    { title: "Smart Screening System (ATS)", tech: "Flutter, Firebase, REST API", desc: "Rule-based CV screening system with scoring logic.", type: "Final Project", gradient: "from-cyber-neon to-blue-500", codeLink: "https://github.com/Rasyairgiawan", demoLink: "" },
    { title: "POS Flutter App", tech: "Flutter, Dart, Firebase, Bluetooth", desc: "Cashier app with Bluetooth printer integration.", type: "Mobile App", gradient: "from-green-400 to-cyber-neon", codeLink: "https://github.com/Rasyairgiawan", demoLink: "" },
    { title: "Link.id - Web Platform", tech: "Laravel, PHP, MySQL, Blade", desc: "Web platform with auth & CRUD features.", type: "Full-Stack Web", gradient: "from-orange-400 to-red-500", codeLink: "https://github.com/Rasyairgiawan", demoLink: "" },
    { title: "Merceuk (E-Commerce)", tech: "Flutter, Figma, UI/UX", desc: "Figma to code implementation.", type: "UI Implementation", gradient: "from-purple-400 to-pink-500", codeLink: "https://github.com/Rasyairgiawan", demoLink: "" },
    { title: "Teaching Journal System", tech: "Figma, UI/UX, Prototyping", desc: "UI/UX design prototype.", type: "UI/UX Design", gradient: "from-yellow-400 to-orange-500", codeLink: "https://github.com/Rasyairgiawan", demoLink: "" },
    { title: "Career Page - Jobnation.id", tech: "Laravel, Blade, MySQL, GitHub", desc: "Maintained website UI & career page features.", type: "Professional Work", gradient: "from-blue-400 to-cyber-neon", codeLink: "https://github.com/Rasyairgiawan", demoLink: "" }
  ],
  milestones: [
    { year: "2023", title: "SMK Negeri 2 Malang", desc: "Graduated Computer Network Engineering • GPA: 85.82", icon: "🎓", color: "from-cyber-neon to-blue-500" },
    { year: "2023", title: "Intern - PT Universal Big Data", desc: "Dashboard development using Flutter & REST API", icon: "💼", color: "from-purple-500 to-pink-500" },
    { year: "2024", title: "UIN Maulana Malik Ibrahim", desc: "Started Informatics Engineering • GPA: 3.73", icon: "🎓", color: "from-green-400 to-cyber-neon" },
    { year: "2025-2026", title: "Software Developer Intern", desc: "Jobnation.id • Agile/Scrum • Score: 83.5", icon: "💼", color: "from-orange-500 to-red-500" },
    { year: "2026", title: "Full-Stack Cohort", desc: "Dicing x DBS Scholarship Awardee", icon: "🚀", color: "from-cyber-neon to-purple-500" }
  ],
  certifications: [
    { title: "BNSP Computer Networking (Level II)", valid: "Valid until 2027" },
    { title: "Coding Camp by RevoU - Front-End", valid: "" },
    { title: "AI Coding Buddy - Dicing Indonesia", valid: "" },
    { title: "Runner-Up IT Incubation Program", valid: "UIN Malang" }
  ],
  texts: {
    skillsTitle: "Tech",
    skillsSubtitle: "WHAT I USE",
    skillsStackWord: "Stack",
    projectsTitle: "Featured",
    projectsSubtitle: "MY WORK",
    projectsProjectWord: "Projects",
    projectsGithub: "https://github.com/Rasyairgiawan",
    timelineTitle: "My",
    timelineSubtitle: "THE PATH",
    timelineJourneyWord: "Journey"
  }
};

const AdminContext = createContext(null);

export function AdminProvider({ children }) {
  const [isAdmin, setIsAdmin] = useState(false);

  // Theme state
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('portfolio-theme') || 'dark'; } catch (e) { return 'dark'; }
  });

  const [hero, setHero] = useState(() => {
    try { const saved = localStorage.getItem('admin-hero'); return saved ? JSON.parse(saved) : defaultData.hero; } catch (e) { return defaultData.hero; }
  });
  
  const [about, setAbout] = useState(() => {
    try { const saved = localStorage.getItem('admin-about'); return saved ? JSON.parse(saved) : defaultData.about; } catch (e) { return defaultData.about; }
  });
  
  const [footer, setFooter] = useState(() => {
    try { const saved = localStorage.getItem('admin-footer'); return saved ? JSON.parse(saved) : defaultData.footer; } catch (e) { return defaultData.footer; }
  });
  
  const [skills, setSkills] = useState(() => {
    try { const saved = localStorage.getItem('admin-skills'); return saved ? JSON.parse(saved) : defaultArrays.skills; } catch (e) { return defaultArrays.skills; }
  });
  
  const [projects, setProjects] = useState(() => {
    try { const saved = localStorage.getItem('admin-projects'); return saved ? JSON.parse(saved) : defaultArrays.projects; } catch (e) { return defaultArrays.projects; }
  });
  
  const [milestones, setMilestones] = useState(() => {
    try { const saved = localStorage.getItem('admin-milestones'); return saved ? JSON.parse(saved) : defaultArrays.milestones; } catch (e) { return defaultArrays.milestones; }
  });
  
  const [certifications, setCertifications] = useState(() => {
    try { const saved = localStorage.getItem('admin-certifications'); return saved ? JSON.parse(saved) : defaultArrays.certifications; } catch (e) { return defaultArrays.certifications; }
  });
  
  const [texts, setTexts] = useState(() => {
    try { const saved = localStorage.getItem('admin-texts'); return saved ? JSON.parse(saved) : defaultArrays.texts; } catch (e) { return defaultArrays.texts; }
  });

  // Auto-save
  useEffect(() => { localStorage.setItem('portfolio-theme', theme); }, [theme]);
  useEffect(() => { localStorage.setItem('admin-hero', JSON.stringify(hero)); }, [hero]);
  useEffect(() => { localStorage.setItem('admin-about', JSON.stringify(about)); }, [about]);
  useEffect(() => { localStorage.setItem('admin-footer', JSON.stringify(footer)); }, [footer]);
  useEffect(() => { localStorage.setItem('admin-skills', JSON.stringify(skills)); }, [skills]);
  useEffect(() => { localStorage.setItem('admin-projects', JSON.stringify(projects)); }, [projects]);
  useEffect(() => { localStorage.setItem('admin-milestones', JSON.stringify(milestones)); }, [milestones]);
  useEffect(() => { localStorage.setItem('admin-certifications', JSON.stringify(certifications)); }, [certifications]);
  useEffect(() => { localStorage.setItem('admin-texts', JSON.stringify(texts)); }, [texts]);

  // Update html class saat theme berubah
  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
  }, [theme]);

  const login = (password) => {
    if (password === 'rasya2026') { setIsAdmin(true); return true; }
    return false;
  };
  
  const logout = () => setIsAdmin(false);

  const resetAll = () => {
    if (window.confirm('Reset ALL data to default?')) {
      setTheme('dark');
      setHero(defaultData.hero);
      setAbout(defaultData.about);
      setFooter(defaultData.footer);
      setSkills(defaultArrays.skills);
      setProjects(defaultArrays.projects);
      setMilestones(defaultArrays.milestones);
      setCertifications(defaultArrays.certifications);
      setTexts(defaultArrays.texts);
    }
  };

  const value = {
    isAdmin, login, logout, resetAll,
    theme, setTheme,
    hero, setHero,
    about, setAbout,
    footer, setFooter,
    skills, setSkills,
    projects, setProjects,
    milestones, setMilestones,
    certifications, setCertifications,
    texts, setTexts
  };

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) throw new Error('useAdmin must be used within AdminProvider');
  return context;
}
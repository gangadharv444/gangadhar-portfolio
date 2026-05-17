export const portfolioConfig = {
  // Personal Details
  name: "Gangadhar V",
  title: "AI/ML Developer & Data Science Student",
  tagline: "Portfolio · 2025",
  heroSubtitle: "Crafted with glass",
  heroDescription: "Hover the cards below",
  
  // Contact Info
  email: "gangadharv.444@gmail.com",
  phone: "+91 8197094388",
  github: "https://github.com/gangadharv444",
  linkedin: "https://www.linkedin.com/in/gangadhar-v-776152385/",
  leetcode: "https://leetcode.com/u/gangadharv/",
  
  // Profile Photo (Place your photo in public/images/profile.jpg)
  // Or use an online URL. For now, it's a placeholder.
  profileImage: "/images/profile.jpg",
  
  // About Section
  about: `I am a Data Science engineering student at Sai Vidya Institute of Technology, Bengaluru, with a strong foundation in Machine Learning, Deep Learning, and Web Development. I enjoy solving complex problems (200+ LeetCode problems solved) and building scalable, intelligent applications.`,
  
  // Education
  education: [
    {
      degree: "B.E., Computer Science and Engineering (Data Science)",
      institution: "Sai Vidya Institute of Technology, Bengaluru",
      duration: "Sep 2023 – Present",
      score: "CGPA: 8.39/10"
    },
    {
      degree: "Pre University Course, PCMCs",
      institution: "Sree Venkateshwara PU college, Bengaluru",
      duration: "Aug 2021 – Aug 2023",
      score: "91.16%"
    }
  ],
  
  // Skills
  skills: [
    { category: "Languages", items: ["Python", "JavaScript", "C/C++", "Java", "SQL", "HTML/CSS"] },
    { category: "Frameworks", items: ["React.js", "Node.js", "Express.js", "FastAPI", "Next.js"] },
    { category: "AI & ML", items: ["TensorFlow", "PyTorch", "Deep Learning", "Neural Networks", "Llama-3 RAG", "XGBoost"] },
    { category: "Tools & Databases", items: ["Git", "MongoDB", "PostgreSQL", "Jupyter", "VS Code"] }
  ],
  
  // Projects
  projects: [
    {
      id: "smart-court",
      title: "Smart Court Assistant",
      shortDescription: "Offline, air-gapped legal AI assistant",
      fullDescription: "A 100% offline, air-gapped legal AI assistant for the Indian Judiciary. Features local Llama-3 RAG, regional language OCR, and deterministic IPC-to-BNS transition mapping.",
      link: "https://github.com/gangadharv444/smart-court-assistant-",
      videoUrl: "/videos/smart_court_assistant.mp4",
      icon: "IconGavel", // Will map to Tabler Icon
      color: "rgba(120, 60, 255, 0.9)",
      bgGradient: "rgba(120, 60, 255, 0.15)",
      borderColor: "rgba(160, 100, 255, 0.4)"
    },
    {
      id: "power-prophet",
      title: "PowerProphet",
      shortDescription: "ML power outage prediction system",
      fullDescription: "ML-powered power outage risk prediction system for Karnataka, India. Built with FastAPI, Next.js, and XGBoost to forecast potential outages efficiently.",
      link: "https://power-prophet-nine.vercel.app/",
      videoUrl: "/videos/powerprophet.mp4",
      icon: "IconBolt",
      color: "rgba(0, 200, 160, 0.9)",
      bgGradient: "rgba(0, 180, 130, 0.15)",
      borderColor: "rgba(0, 200, 160, 0.4)"
    },
    {
      id: "meal-rescue",
      title: "Meal Rescue Planner",
      shortDescription: "Frontend UI/UX for meal planning",
      fullDescription: "A comprehensive frontend application for meal planning and rescue, featuring a clean UI built with React.js, optimizing the user experience for seamless navigation.",
      link: "https://meal-rescue-planner-frontend-cxgj.vercel.app/",
      videoUrl: "/videos/mealrescue.mp4",
      icon: "IconSalad",
      color: "rgba(255, 80, 160, 0.9)",
      bgGradient: "rgba(220, 50, 130, 0.15)",
      borderColor: "rgba(255, 80, 160, 0.4)"
    }
  ]
};

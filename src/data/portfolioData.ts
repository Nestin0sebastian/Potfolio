import { Project, SkillCategory, TimelineItem, Certification } from '../types';

export const PERSONAL_INFO = {
  name: "Nestin Sebastian",
  monogram: "NS",
  roles: [
    "BCA Student",
    "Aspiring Web Developer",
    "Frontend & Software Trainee"
  ],
  heroTagline: "BCA Student | Aspiring Web Developer",
  shortBio: "BCA student with strong interest in web development and programming. Skilled in HTML, CSS, JavaScript, C, Java, and Python. Passionate about building web applications and learning modern technologies. Seeking an opportunity to gain practical experience through a web development internship.",
  aboutStory: [
    {
      title: "Who I Am",
      content: "I'm Nestin Sebastian, a BCA student and aspiring web developer based in Kerala, India. I am passionate about creating clean, accessible, and user-friendly web applications."
    },
    {
      title: "Training Experience — Brototype",
      content: "Completed 9 months of intensive full-stack web development and programming training at Brototype. Learned fundamental concepts of building web applications."
    },
    {
      title: "Academic Education",
      content: "Currently pursuing Bachelor of Computer Applications (BCA) at De Paul Institute of Science & Technology, Kerala. Studying programming, databases, and software development to build strong technical foundations."
    },
    {
      title: "Recognitions & Competitions",
      content: "Earned 2nd Place in the INNOVX 2026 Ideathon Competition at DiST, presented an NLP Case Study at the NIMIT International Conference, and completed the be10x AI Tools Workshop."
    }
  ],
  contact: {
    email: "nestin005@gmail.com",
    phone: "9778227886",
    location: "Kerala, India",
    linkedin: "https://linkedin.com/in/nestin-sebastian",
    github: "https://github.com/nestin-sebastian",
    resumeUrl: "/Nestin_Sebastian_Resume.pdf"
  },
  stats: [
    { label: "Months Bootcamp Training", value: "9" },
    { label: "Web Application Projects", value: "2" },
    { label: "Programming & Web Tech", value: "6+" },
    { label: "Ideathon Award", value: "2nd Place" }
  ]
};

export const PROJECTS: Project[] = [
  {
    id: "dental-booking",
    title: "Nearby Dental Appointment Booking Website",
    shortDescription: "A website that allows users to search and book nearby doctors with clean navigation, improved user interaction, and accessibility.",
    fullDescription: "Developed a comprehensive website that allows users to search and book nearby doctors. Designed a clean, intuitive, and user-friendly interface for easy navigation while implementing features to optimize user interaction and accessibility.",
    category: "Major",
    type: "Web Application",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
    techStack: ["HTML", "CSS", "JavaScript"],
    features: [
      "Allows users to search and book nearby doctors seamlessly",
      "Designed a clean and user-friendly interface for easy navigation",
      "Implemented features to improve user interaction and accessibility",
      "Optimized layout responsiveness across modern web browsers"
    ],
    problemStatement: "Users often struggle to find and schedule appointments with nearby specialized doctors due to clunky, unintuitive booking interfaces.",
    solution: "Built a accessible web application that streamlines local doctor search and appointment booking with clean navigation.",
    architectureDetails: [
      "Semantic HTML5 structure for structured page organization",
      "CSS3 styling for responsive cards and form layouts",
      "Vanilla JavaScript for dynamic DOM manipulation and search filtering"
    ],
    challenges: [
      "Designing responsive form steps that remain easy to use on mobile devices",
      "Ensuring clean cross-browser layout compatibility and accessibility"
    ],
    learnings: [
      "Mastered core web fundamentals: DOM manipulation, events, and semantic HTML",
      "Gained deep appreciation for user experience and interface accessibility"
    ],
    liveUrl: "https://linkedin.com/in/nestin-sebastian",
    githubUrl: "https://github.com/nestin-sebastian",
    featured: true
  },
  {
    id: "shoes-ecommerce",
    title: "Shoes E-commerce Platform",
    shortDescription: "An e-commerce website for displaying and browsing shoe products with structured product layouts, responsive styling, and enhanced page organization.",
    fullDescription: "Developed a basic e-commerce website for displaying and browsing shoe products. Designed product pages with a structured layout and responsive styling, focusing on improving user experience, browsing fluidity, and page organization.",
    category: "Major",
    type: "E-Commerce Website",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
    techStack: ["HTML", "CSS", "JavaScript"],
    features: [
      "Basic e-commerce platform for browsing and viewing shoe products",
      "Structured product page layout with clear pricing and details",
      "Responsive styling tailored for mobile and desktop screens",
      "Focused on improving user experience and page organization"
    ],
    problemStatement: "E-commerce shoppers require clear product organization, fast page load times, and structured product pages to make buying decisions.",
    solution: "Created a responsive footwear e-commerce application focusing on intuitive product grids and clean UI hierarchy.",
    architectureDetails: [
      "Modular HTML components for product cards and details views",
      "CSS Flexbox & Grid layouts for responsive product galleries",
      "JavaScript event handlers for interactive cart and item views"
    ],
    challenges: [
      "Building a clean, uncluttered layout for multiple shoe categories",
      "Ensuring image aspect ratios remain consistent across screen sizes"
    ],
    learnings: [
      "Improved skills in CSS grid systems and responsive UI organization",
      "Learned essential e-commerce layout patterns and visual hierarchy"
    ],
    liveUrl: "https://linkedin.com/in/nestin-sebastian",
    githubUrl: "https://github.com/nestin-sebastian",
    featured: true
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Programming Languages",
    description: "Core languages for software development and algorithm design.",
    skills: [
      { name: "C", level: "Intermediate", iconName: "Cpu", highlight: "Core Language" },
      { name: "Java", level: "Intermediate", iconName: "Coffee", highlight: "OOP Principles" },
      { name: "Python", level: "Intermediate", iconName: "Terminal", highlight: "Scripting & Logic" }
    ]
  },
  {
    category: "Web Technologies",
    description: "Frontend web development tools for building interactive user interfaces.",
    skills: [
      { name: "HTML", level: "Advanced", iconName: "Layout", highlight: "Semantic Structure" },
      { name: "CSS", level: "Advanced", iconName: "Palette", highlight: "Responsive Styling" },
      { name: "JavaScript", level: "Advanced", iconName: "Code2", highlight: "Dynamic UI Logic" }
    ]
  },
  {
    category: "Tools & Environments",
    description: "Development tools and AI assistants used for coding and productivity.",
    skills: [
      { name: "VS Code", level: "Advanced", iconName: "FileCode", highlight: "Primary IDE" },
      { name: "ChatGPT", level: "Advanced", iconName: "Sparkles", highlight: "AI Productivity" }
    ]
  }
];

export const TIMELINE: TimelineItem[] = [
  {
    id: "brototype",
    title: "Training Experience — Brototype (9 Months)",
    organization: "Brototype",
    location: "Kerala, India",
    period: "9 Months",
    duration: "Full-Time Trainee",
    roleType: "Experience & Training",
    description: "Completed 9 months of training in web development and programming. Learned fundamental concepts of building web applications.",
    highlights: [
      "Completed 9 months of structured training in web development and programming",
      "Learned fundamental concepts of building responsive web applications",
      "Developed web projects focusing on user interface design and accessibility"
    ],
    badgeText: "9 Months Training"
  },
  {
    id: "depaul-bca",
    title: "Bachelor of Computer Applications (BCA)",
    organization: "De Paul Institute of Science & Technology",
    location: "Kerala, India",
    period: "Ongoing",
    duration: "Undergraduate Degree",
    roleType: "Education",
    description: "Currently pursuing BCA degree. Studying programming, databases, and software development while building strong technical and analytical foundations.",
    highlights: [
      "Studying programming, databases, and software development",
      "Building strong technical and analytical foundations for software engineering",
      "Active participant in college ideathons and technical conferences"
    ],
    badgeText: "BCA — Ongoing"
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "be10x-ai",
    title: "AI Tools Workshop",
    issuer: "be10x",
    description: "Hands-on workshop covering AI tools and productivity enhancements for modern software workflows.",
    skillsLearned: ["AI Tools", "Developer Productivity", "Workflow Automation"],
    credentialBadge: "Workshop Certificate"
  },
  {
    id: "nlp-conference",
    title: "International Conference Presentation — NLP Case Study",
    issuer: "NIMIT",
    description: "Presented a research case study on Natural Language Processing (NLP) at the NIMIT International Conference.",
    skillsLearned: ["NLP", "Technical Research", "Academic Presentation"],
    credentialBadge: "Conference Presentation"
  },
  {
    id: "ideathon-2nd-place",
    title: "2nd Place – Ideathon Competition (INNOVX 2026)",
    issuer: "De Paul Institute of Science & Technology (DiST)",
    description: "Awarded 2nd place in the INNOVX 2026 Ideathon Competition for innovative technical project proposal.",
    skillsLearned: ["Innovation", "Problem Solving", "Pitching & Presentation"],
    credentialBadge: "2nd Place Award"
  }
];

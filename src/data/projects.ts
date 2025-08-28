export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  technologies: string[];
  features: string[];
  achievements: string[];
  timeline: string;
  links: {
    demo?: string;
    github?: string;
    case_study?: string;
  };
  image?: string;
  color: string;
}

export const projects: Project[] = [
  {
    slug: "job-networking-portal",
    title: "Job Networking Portal",
    subtitle: "MERN Stack with AI/NLP and Solana Integration",
    description: "A comprehensive job portal platform with AI-powered skill matching and blockchain-based payments.",
    longDescription: "Built during my 12-week Full-Stack Development internship at APSSDC, this project combines modern web technologies with cutting-edge AI and blockchain features. The platform serves as a networking hub for job seekers and employers, featuring intelligent job matching and secure on-chain transactions.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "AI/NLP", "Solana", "JWT", "REST API"],
    features: [
      "20 reusable React components with modular architecture",
      "15+ secure RESTful API endpoints with validation",
      "Token-based authentication and authorization",
      "AI/NLP model for skill extraction from user bios",
      "Solana blockchain integration for payments",
      "Responsive UI with 40% improved user engagement",
      "Cross-origin (CORS) handling and deployment optimization"
    ],
    achievements: [
      "Served 100+ beta users during initial launch",
      "Achieved 92% accuracy in AI skill extraction",
      "Improved job matching success rate by 40%",
      "Reduced transaction time to 2 seconds with Solana",
      "Maintained 99% uptime across production environments"
    ],
    timeline: "Jun 2023 – Sep 2023 (3 months)",
    links: {
      demo: "https://job-portal-demo.vercel.app",
      github: "https://github.com/bhaskarreddy/job-networking-portal"
    },
    color: "from-blue-500 to-purple-600"
  },
  {
    slug: "weather-app",
    title: "Weather App",
    subtitle: "Interactive React Application with Real-time Data",
    description: "Modern weather forecasting application with global city support and real-time updates.",
    longDescription: "A feature-rich weather application built with React, showcasing clean component architecture and efficient API integration. The app provides comprehensive weather information for cities worldwide with automatic updates and responsive design.",
    technologies: ["React", "JavaScript", "HTML5", "CSS3", "OpenWeatherMap API", "Responsive Design"],
    features: [
      "10+ reusable React components",
      "98% code modularity for maintainable development",
      "Real-time weather data for 200,000+ cities globally",
      "15-minute interval data updates",
      "Support for simultaneous user requests",
      "Mobile-responsive design",
      "Clean and intuitive user interface"
    ],
    achievements: [
      "Connected to OpenWeatherMap API successfully",
      "Achieved 98% code modularity",
      "Support for 200,000+ cities worldwide",
      "Optimized for simultaneous user requests",
      "Implemented efficient state management"
    ],
    timeline: "Feb 2024 – May 2024 (4 months)",
    links: {
      demo: "https://weather-app-demo.vercel.app",
      github: "https://github.com/bhaskarreddy/weather-app"
    },
    color: "from-green-500 to-blue-600"
  },
  {
    slug: "hr-management-system",
    title: "HR Management System",
    subtitle: "Django & MongoDB Full-Stack Solution",
    description: "Comprehensive HR management platform with automated workflows and secure data handling.",
    longDescription: "A robust HR management system built with Django and MongoDB, designed to handle complex HR operations efficiently. The system features automated data seeding, secure credential management, and scalable architecture for growing organizations.",
    technologies: ["Python", "Django", "MongoDB", "Database Management", "Environment Variables", "Security"],
    features: [
      "Full-stack architecture with Django backend",
      "MongoDB database with 5 core HR entities",
      "Support for concurrent user records",
      "Django command for automated data seeding",
      "Secure credential management via environment variables",
      "Scalable database design",
      "Administrative dashboard and user management"
    ],
    achievements: [
      "90% reduction in manual setup time",
      "Secure environment variable implementation",
      "Efficient handling of concurrent users",
      "Automated data seeding functionality",
      "Robust database architecture"
    ],
    timeline: "Sep 2023 – Dec 2023 (4 months)",
    links: {
      github: "https://github.com/bhaskarreddy/hr-management-system"
    },
    color: "from-purple-500 to-pink-600"
  }
];

export default projects;

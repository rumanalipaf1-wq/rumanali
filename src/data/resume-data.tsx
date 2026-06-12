import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";

export const RESUME_DATA = {
  name: "Rubas Ali",
  initials: "5h3rd1l",
  location: "Islamabad, Pakistan",
  locationLink: "https://www.google.com/maps/place/Islamabad,+Islamabad+Capital+Territory/@33.6161162,73.086108,11z/data=!3m1!4b1!4m6!3m5!1s0x38dfbfd07891722f:0x6059515c3bdb02b6!8m2!3d33.6995086!4d73.0362897!16zL20vMGRoZDU?entry=ttu",
  about:
    "Passionate Cyber Security student dedicated to exploring the field. 🇵🇰",
  summary:
    "As a BS Cyber Security student passionate about offensive security and development, I actively explore vulnerabilities through CTFs—frequently ranking in the top 10. I’ve gained practical experience through an internship at Securely Innovations and continue to refine my skills in penetration testing, defensive strategies, and secure development to better protect digital assets and contribute meaningfully to the field.",
  avatarUrl: "https://i.imgur.com/4xuiTsd.jpeg",
  contact: {
    email: "rubasali.paf@gmail.com",
    tel: "+923249008649",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/5h3rd1l",
        icon: GitHubIcon,
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/rubasali/",
        icon: LinkedInIcon,
      },
    ],
  },
  education: [
    {
      school: "Air University",
      degree: "Bachelor's Degree in Cyber Security",
      start: "2024",
      end: "present",
    },
    {
      school: "Fazaia Intermediate College, Kohat",
      degree: "FSc",
      start: "2021",
      end: "2023",
    },
    {
      school: "Army Public School & College, Kohat",
      degree: "Matric",
      start: "2019",
      end: "2021",
    },
  ],
  work: [
    {
      company: "Securely Innovations",
      link: "https://securely.pk/",
      badges: ["Remote"],
      title: "Summer Intern",
      start: "July, 2024",
      end: "August, 2024",
      description:
        "Red Team Intern. Training Internship.",
    },
  ],
  skills: [
    "Linux Proficiency",
    "C++",
    "OSINT",
    "Docker",
    "Stegnography",
    "Web Exploitation",
  ],
projects: [
  {
    name: "Password Manager",
    description: "A secure password manager built using C++ with encryption and file-based storage.",
    link: "https://github.com/yourusername/password-manager",
    badges: ["C++", "Encryption", "File I/O"],
  },
  {
    name: "Phone Number OSINT Tool",
    description: "A tool that searches for phone number details using a local database and public OSINT sources.",
    link: "https://github.com/yourusername/phone-osint-tool",
    badges: ["Python", "OSINT"],
  },
  {
    name: "Air University Attendance Calculator",
    description: "A simple tool to calculate attendance percentage for students based on AU's attendance policy.",
    link: "https://github.com/yourusername/au-attendance-calculator",
    badges: ["JavaScript", "HTML/CSS"],
  },
  {
    name: "AUCSS Website",
    description: "Official website for the Air University Cyber Security Society. Redesigned and updated for clarity, performance, and modern styling.",
    link: "https://github.com/yourusername/aucss-website",
    badges: ["Next.js", "TailwindCSS", "UI/UX"],
  },
],

  certifications: [
  {
    name: "SQL Injection Attacks",
    link: "https://codered.eccouncil.org/certificate/7e332b11-9cc0-40e0-be3f-137f4ea330d6?logged=true",
    skills: ["SQL Injection", "SQLmap", "jSQL", "Crunch"],
    badges: ["EC-Council"],
  },
    {
      name: "Android Bug Bounty Hunting",
      link: "https://codered.eccouncil.org/certificate/caee8949-f090-4482-b899-a785a274a094?logged=true",
      skills: ["ADB", "Drozer", "MobSF", "Frida"],
      badges: ["EC-Council"],
    },
    {
      name: "Introduction to Dark Web, Anonymity, and Cryptocurrency",
      link: "https://codered.eccouncil.org/certificate/254f89da-281f-4526-8737-a4bde93f2b07?logged=true",
      skills: ["Tor", "Proxy Chains", "I2P", "Threat Intel", "Bitcoin"],
      badges: ["EC-Council"],
    },
  ],
    achievements: [ // New achievements section
    {
      title: "Byteboltsec CTF (Air University)",
      description: "My team secured 12th place with a total of 2,150 points.",
      date: "Sept, 2023",
    },
    {
      title: "Cyber Sleuth Quest (SS-CASE-IT)",
      description: "We, secured 10th place in the competition.",
      date: "Dec, 2023",
    }, // <- Missing comma here
    {
      title: "SOFTEC’24 CTF (FAST NUCES)",
      description: "We, achieved 10th place with a total of 530 points.",
      date: "Feb, 2024",
    },
    {
      title: "Bandits CTF (Air University)",
      description: "My team, Aim-7's, managed to secure 12th position.",
      date: "March, 2024",
    },
    {
      title: "GEOINT (Air University)",
      description: "Our team delivered an excellent performance.",
      date: "May, 2024",
    },
    {
      title: "TheCyberThesis CTF (Air University)",
      description: "Scored 4762 points as a solo competitor, securing 3rd place for my team Aim-7's.",
      date: "Sept, 2024",
    },
    {
      title: "AirRange CTF 101 (Air University)",
      description: "Secured 1st position among the entire F24 Cys Batch.",
      date: "Oct, 2024",
    },
    {
      title: "AirNexus F24 - CTF",
      description: "My team, Aim-7, and I secured the runners-up award with an impressive 555 points.",
      date: "Dec, 2024",
    },
      ],
} as const;

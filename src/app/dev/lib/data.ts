export const TerminalCommands = [
  "help",
  "about",
  "projects",
  "skills",
  "experience",
  "education",
  "certifications",
  "contact",
  "resume",
  "whoami",
  "ls",
  "current",
  "github",
  "linkedin",
  "sudo",
  "cls",
];

export const TerminalCommandOutput: Record<string, string> = {
  help: `Available commands:
  - help           : Display this menu
  - about          : Professional summary
  - projects       : View key technical work
  - skills         : Technical stack and proficiencies
  - experience     : Career trajectory
  - education      : Academic background
  - certifications : Professional credentials
  - resume         : Access official CV
  - contact        : Get in touch
  - whoami         : Personal philosophy
  - ls             : List directory structure
  - current        : Active focus areas
  - github         : Visit GitHub profile
  - linkedin       : Visit LinkedIn profile
  - cls            : Clear terminal screen`,

  about: `I am Saransh Bangar, a Software Engineer and Full-Stack Developer dedicated to building scalable and efficient web applications. Currently, I am a Technology Apprentice at Morgan Stanley, where I contribute to engineering robust solutions within the financial technology sector. I specialize in bridging high-performance backend logic with intuitive, responsive user interfaces.`,

  projects: `Selected Technical Work:
  1. CloudSRM          - Internal cloud storage solution for the SRM community
  2. Blogging Platform - Markdown-based CMS built with Node.js and React
  3. Dev Portfolio     - Interactive terminal-themed portfolio site
  (Detailed documentation available on GitHub)`,

  skills: `Frontend: JavaScript, TypeScript, React, Next.js, TailwindCSS
Backend : Node.js, Express, MongoDB, REST APIs, JWT Authentication
Tools   : Git, Vercel, Firebase, VS Code, Figma
Core    : Data Structures, Algorithms, Agile Methodologies, System Design`,

  experience: `Technology Apprentice @ Morgan Stanley
  - Engineering enterprise-level financial technology solutions.

Full-Stack Intern @ Erino
  - Developed and deployed production features using the MERN stack.

Dev Intern @ Fuelemy
  - Optimized backend API performance and managed database schema architecture.

Frontend Intern @ Falcon Inc
  - Constructed reusable UI component libraries using React.js.`,

  education: `Bachelor of Technology in Computer Science & Engineering
SRM Institute of Science & Technology
Graduated 2025`,

  certifications: `[01] AWS Certified Solutions Architect - Associate
[02] Meta Front-End Developer Professional Certificate
[03] Certified JavaScript Developer`,

  contact: `Email     : saransh.bangar@example.com
Portfolio : https://www.bangarji.com/dev
LinkedIn  : https://www.linkedin.com/in/saransh-bangar/
GitHub    : https://github.com/SaranshBangar`,

  resume: `Accessing electronic resume... 
(Direct link: https://www.bangarji.com/resume.pdf)`,

  whoami: `A software engineer driven by the intersection of clean code and financial technology. I focus on building systems that are not only functional but also maintainable and performance-oriented.`,

  ls: `Directories:
  drwxr-xr-x  projects/
  drwxr-xr-x  experience/
  drwxr-xr-x  certifications/
  -rw-r--r--  resume.pdf
  -rw-r--r--  about.txt`,

  current: `Focus areas:
  - Enterprise Engineering at Morgan Stanley
  - Advancing expertise in Distributed Systems
  - Contributing to open-source financial tools`,

  github: `https://github.com/SaranshBangar`,

  linkedin: `https://www.linkedin.com/in/saransh-bangar/`,

  sudo: `Permission denied: User is not in the sudoers file. This incident will be reported to the administrator.`,

  cls: "",
};

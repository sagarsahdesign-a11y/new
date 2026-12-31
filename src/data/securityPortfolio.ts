import imgExploit2Detect from "../assets/security/exploit2detect.jpg";
import imgDetectionLab from "../assets/security/detection-lab.jpg";
import imgShieldUX from "../assets/security/shieldux.jpg";
import imgCloudSentinel from "../assets/security/cloudsentinel.jpg";
import imgVulnScan from "../assets/security/vulnscan-cli.jpg";
import imgPasswordAnalyzer from "../assets/security/password-analyzer.jpg";
import imgSecureLogin from "../assets/security/secure-login.jpg";

export const RESUME_URL =
  "https://drive.google.com/file/d/1NSSSR9MKdiRciAEcfZgIQoNnb9yb9stK/view?usp=sharing";

export const UIUX_RESUME_URL =
  "https://drive.google.com/file/d/1s1JNBPGIjJXA0s1_z7HFP2htHEjN-QSb/view?usp=drivesdk";

export const securityHero = {
  availability: "Available for full-time opportunities",
  title: "Cybersecurity Analyst & Detection Engineer.",
  subtitle:
    "I'm Sagar Shah, a cybersecurity undergraduate focused on detection engineering, security automation, and building tools that help security teams identify and respond to threats.",
  location: "Bengaluru, India",
  socials: [
    { label: "GitHub", href: "https://github.com/sagarsahdesign-a11y", external: true },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sagar-shah-389980319/", external: true },
    { label: "Research", href: "#sec-research", external: false },
    { label: "Email", href: "mailto:sagar.sah.design@gmail.com", external: false },
  ],
  stats: [
    { value: "05+", label: "Security Projects" },
    { value: "02", label: "Research Papers & Manuscripts" },
    { value: "11", label: "MITRE ATT&CK Techniques Tested" },
    { value: "01", label: "Cybersecurity Internship" },
  ],
};

export const securityAbout = {
  heading: "Understanding threats. Building better defenses.",
  paragraphs: [
    "I'm a cybersecurity undergraduate from Nepal, currently pursuing my B.Tech in Cyber Security in India.",
    "My primary interests are detection engineering, SOC operations, cloud security, and security automation.",
    "I enjoy building controlled security environments, analyzing logs, developing custom detection rules, and evaluating how effectively security systems respond to threats.",
    "My background in UI/UX design also helps me build security tools that are intuitive, accessible, and practical for everyday use.",
  ],
  details: [
    { label: "Name", value: "Sagar Kumar Sah" },
    { label: "Location", value: "Bengaluru, India" },
    { label: "Nationality", value: "Nepali" },
    { label: "Education", value: "B.Tech in Cyber Security" },
    { label: "Graduation", value: "2027" },
    { label: "Focus", value: "Blue Team & Detection Engineering" },
    { label: "Availability", value: "Full-time opportunities" },
    { label: "Languages", value: "English, Nepali, Hindi" },
  ],
};

export const exploit2Detect = {
  badge: "FINAL YEAR PROJECT · 2026",
  title: "Exploit2Detect",
  subtitle: "Web Attack Replay & SOC Detection Validation Platform",
  cover: imgExploit2Detect,
  summary:
    "A security validation platform that helps security teams evaluate whether their existing monitoring systems can detect known web attacks in a controlled environment.",
  category: "Detection Engineering · Security Automation · Blue Team",
  role: "Security Researcher & Project Developer",
  problem: [
    "Security teams often deploy detection rules without continuously verifying whether those rules remain effective.",
    "Configuration changes, disabled rules, and logging failures can silently create detection gaps.",
    "Exploit2Detect addresses this problem through repeatable detection validation.",
  ],
  solution:
    "Developed a platform that runs controlled security tests against an isolated web application, correlates the resulting events with Wazuh SIEM alerts, and presents detection coverage through a centralized dashboard.",
  features: [
    "Automated security validation",
    "Wazuh SIEM integration",
    "Custom detection rules",
    "Detection coverage monitoring",
    "Historical validation reports",
    "Detection drift visualization",
    "MITRE ATT&CK mapping",
    "PASS/FAIL validation results",
  ],
  techStack: [
    { component: "Frontend", technology: "React, Vite" },
    { component: "Backend", technology: "Python, FastAPI" },
    { component: "Database", technology: "SQLite" },
    { component: "SIEM", technology: "Wazuh" },
    { component: "Infrastructure", technology: "Ubuntu, Docker" },
    { component: "Testing Environment", technology: "DVWA" },
    { component: "Frameworks", technology: "OWASP Top 10, MITRE ATT&CK" },
    { component: "Virtualization", technology: "VirtualBox" },
  ],
  demoResults: [
    { phase: "Baseline", detected: "4/4", coverage: 100, status: "pass" as const },
    { phase: "Detection Drift", detected: "3/4", coverage: 75, status: "alert" as const },
    { phase: "Recovery", detected: "4/4", coverage: 100, status: "pass" as const },
  ],
  keyFinding:
    "The platform successfully identified a 25-percentage-point reduction in detection coverage and verified recovery after the detection issue was resolved.",
  learnings: [
    "SIEM integration and log correlation",
    "Detection rule engineering",
    "Security validation methodology",
    "Detection drift analysis",
    "Full-stack security tool development",
    "Research documentation",
  ],
  githubUrl: "https://github.com/sagarsahdesign-a11y",
};

export interface SecurityProject {
  number: string;
  title: string;
  subtitle?: string;
  stack: string;
  description: string;
  highlights: string[];
  repoUrl: string;
  liveUrl?: string;
  ctaLabel: string;
  cover: string;
}

export const securityProjects: SecurityProject[] = [
  {
    number: "01",
    title: "Detection Engineering Lab",
    stack: "Wazuh · MITRE ATT&CK · Linux",
    description:
      "Built a controlled SOC environment to evaluate and improve Wazuh detection coverage against selected MITRE ATT&CK techniques.",
    highlights: [
      "Evaluated 11 MITRE ATT&CK techniques.",
      "Identified existing detection gaps.",
      "Developed custom detection rules.",
      "Improved tested detection coverage from 72.7% to 100%.",
      "Documented findings in a research preprint.",
    ],
    repoUrl: "https://github.com/sagarsahdesign-a11y/detection-engineering-lab",
    ctaLabel: "View Project",
    cover: imgDetectionLab,
  },
  {
    number: "02",
    title: "ShieldUX",
    subtitle: "AI-Powered Product Security & UX Auditor",
    stack: "Security · Privacy · Accessibility · UX",
    description:
      "An AI-assisted auditing platform that evaluates websites across security, privacy, accessibility, frontend quality, and user experience.",
    highlights: [
      "Multi-category website assessment",
      "Weighted trust scoring",
      "Privacy and security evaluation",
      "Actionable remediation recommendations",
      "Secure server-side API credential handling",
    ],
    repoUrl: "https://github.com/sagarsahdesign-a11y/ShieldUX",
    liveUrl: "https://shield-ux.vercel.app",
    ctaLabel: "GitHub Repository",
    cover: imgShieldUX,
  },
  {
    number: "03",
    title: "CloudSentinel",
    subtitle: "AWS Cloud Security Assessment Tool",
    stack: "Python · AWS · IAM · Cloud Security",
    description:
      "A Python-based cloud security assessment tool designed to identify configuration risks within AWS environments.",
    highlights: [
      "IAM configuration assessment",
      "Security group analysis",
      "Cloud misconfiguration reporting",
      "Remediation recommendations",
      "Automated security reports",
    ],
    repoUrl: "https://github.com/sagarsahdesign-a11y/CloudSentinel",
    ctaLabel: "View Project",
    cover: imgCloudSentinel,
  },
  {
    number: "04",
    title: "VulnScan CLI",
    subtitle: "Vulnerability Assessment Tool",
    stack: "Python · Nmap · CVE · Linux",
    description:
      "A command-line security assessment tool that helps organize vulnerability information and generate structured reports for authorized environments.",
    highlights: [
      "Service inventory",
      "CVE information enrichment",
      "Vulnerability classification",
      "Structured assessment reports",
      "Remediation guidance",
    ],
    repoUrl: "https://github.com/sagarsahdesign-a11y/vulnscan-cli",
    ctaLabel: "View Project",
    cover: imgVulnScan,
  },
  {
    number: "05",
    title: "Password Strength Analyzer",
    subtitle: "Credential Hygiene & Entropy Evaluation Tool",
    stack: "Python · Security Tooling · Authentication",
    description:
      "Security tool built to evaluate password complexity, entropy, and common credential weaknesses.",
    highlights: [
      "Password strength and entropy scoring",
      "Common pattern and weakness detection",
      "Actionable feedback for stronger credentials",
    ],
    repoUrl: "https://github.com/sagarsahdesign-a11y/Password-Strength-Analyzer",
    ctaLabel: "View Project",
    cover: imgPasswordAnalyzer,
  },
  {
    number: "06",
    title: "Secure Login System",
    subtitle: "Hardened Authentication & Session Management",
    stack: "Python · Password Hashing · Session Security",
    description:
      "Authentication system implementing secure password hashing and hardened session management practices.",
    highlights: [
      "Secure password hashing implementation",
      "Session lifecycle and validation controls",
      "Input validation and auth flow hardening",
    ],
    repoUrl: "https://github.com/sagarsahdesign-a11y/Secure-Login-System",
    ctaLabel: "View Project",
    cover: imgSecureLogin,
  },
];

export const researchPublications = [
  {
    number: "01",
    kind: "Research Preprint",
    venue: "ZENODO · 2026",
    title:
      "Evaluation and Enhancement of Wazuh Detection Coverage Against MITRE ATT&CK Techniques in a Linux Environment",
    description:
      "This research evaluates the effectiveness of Wazuh SIEM in detecting selected MITRE ATT&CK techniques within a controlled Linux environment. The study identifies detection gaps and evaluates improvements achieved through custom detection rules.",
    metrics: [
      { label: "Techniques Evaluated", value: "11" },
      { label: "Initial Detection Coverage", value: "72.7%" },
      { label: "Final Detection Coverage", value: "100%" },
      { label: "Improvement", value: "27.3 percentage points" },
      { label: "Repository", value: "Zenodo" },
    ],
    keywords: "Detection Engineering · Wazuh · MITRE ATT&CK · SIEM · Linux Security",
    doi: "10.5281/zenodo.20623506",
    doiUrl: "https://doi.org/10.5281/zenodo.20623506",
  },
  {
    number: "02",
    kind: "Final Year Research Paper",
    venue: "RESEARCH MANUSCRIPT · 2026",
    title:
      "Exploit2Detect: Repeatable Web Attack Replay and Detection Validation for Open-Source SOC Pipelines",
    description:
      "This research presents a lightweight security validation platform that evaluates whether open-source SOC monitoring systems can consistently detect controlled web attacks. The proposed framework integrates an isolated testing environment, automated validation, Wazuh SIEM, and a centralized reporting dashboard.",
    contributions: [
      "Repeatable detection validation methodology",
      "Automated SIEM alert verification",
      "Detection coverage measurement",
      "Open-source SOC integration",
      "Detection gap identification",
    ],
    experimentalResults: [
      { label: "Baseline Experiments", value: "2" },
      { label: "Test Cases per Run", value: "4" },
      { label: "Successful Detections", value: "8/8" },
      { label: "Baseline Coverage", value: "100%" },
      { label: "Missed Detections", value: "0" },
    ],
    contributionNote: "Co-author · Security Research · Platform Development",
    keywords: "OWASP · Detection Validation · Wazuh · Security Automation · SOC",
  },
];

export const technicalSkills = [
  {
    category: "Security Operations",
    items: [
      "Wazuh",
      "Splunk",
      "SIEM Monitoring",
      "Log Analysis",
      "Incident Response",
      "Threat Hunting",
      "Detection Engineering",
    ],
  },
  {
    category: "Security Testing",
    items: [
      "Burp Suite",
      "Wireshark",
      "Nmap",
      "Metasploit",
      "Kali Linux",
      "Vulnerability Assessment",
    ],
  },
  {
    category: "Programming & Automation",
    items: ["Python", "Bash", "SQL", "JavaScript", "FastAPI", "React", "Git & GitHub"],
  },
  {
    category: "Cloud & Infrastructure",
    items: ["AWS", "IAM", "Linux", "Docker", "Ubuntu", "VirtualBox"],
  },
  {
    category: "Frameworks & Standards",
    items: ["MITRE ATT&CK", "OWASP Top 10", "NIST Cybersecurity Framework", "CVE", "CVSS"],
  },
  {
    category: "Additional Expertise",
    items: [
      "UI/UX Design",
      "Figma",
      "Security Dashboard Design",
      "Technical Documentation",
      "Research Writing",
    ],
  },
];

export const securityExperience = [
  {
    role: "Cyber Security Intern",
    org: "THIRANEX",
    period: "June 2026 – July 2026 · Remote",
    primary: true,
    bullets: [
      "Developed a password strength analysis tool.",
      "Built a vulnerability assessment application.",
      "Developed a phishing email detection model using Scikit-learn.",
      "Implemented secure authentication with password hashing and session management.",
      "Gained practical experience in security tool development.",
    ],
  },
  {
    role: "Independent Cybersecurity Researcher",
    org: "Independent Projects",
    period: "2024 – Present",
    primary: true,
    bullets: [
      "Built a Wazuh-based security monitoring environment.",
      "Evaluated detection coverage against MITRE ATT&CK techniques.",
      "Developed security automation and assessment tools.",
      "Conducted research on open-source SOC detection capabilities.",
      "Documented experiments and technical findings.",
    ],
  },
  {
    role: "Design & Content Partner",
    org: "UX Pilot AI",
    period: "May 2026 – Present · Remote",
    primary: false,
    bullets: [
      "Collaborated on AI-assisted product design workflows.",
      "Provided product feedback and usability insights.",
      "Created educational content around AI and product design.",
      "Developed experience in communicating complex technical concepts.",
    ],
  },
];

export const securityEducation = {
  degree: "Bachelor of Technology",
  field: "Cyber Security",
  institution: "Godavari Institute of Engineering & Technology",
  location: "Rajahmundry, Andhra Pradesh, India",
  period: "2023 – 2027",
  coursework: [
    "Network Security",
    "Digital Forensics",
    "Malware Analysis & Reverse Engineering",
    "Intrusion Detection and Prevention Systems",
    "Biometric Security",
    "Cloud Security",
    "Cryptography",
    "Cyber Crime Investigation",
  ],
};

export const securityCertifications = [
  {
    name: "Cisco Ethical Hacker",
    issuer: "Cisco Networking Academy",
    date: "Completed",
    verifyUrl: "https://www.linkedin.com/in/sagar-shah-389980319/",
  },
  {
    name: "Google Cybersecurity Professional Certificate",
    issuer: "Google / Coursera",
    date: "Completed",
    verifyUrl: "https://www.linkedin.com/in/sagar-shah-389980319/",
  },
  {
    name: "Cisco Cyber Threat Management",
    issuer: "Cisco Networking Academy",
    date: "Completed",
    verifyUrl: "https://www.linkedin.com/in/sagar-shah-389980319/",
  },
  {
    name: "Cisco Junior Cybersecurity Analyst Career Path",
    issuer: "Cisco Networking Academy",
    date: "Completed",
    verifyUrl: "https://www.linkedin.com/in/sagar-shah-389980319/",
  },
  {
    name: "Mastercard Cybersecurity Job Simulation",
    issuer: "Mastercard / Forage",
    date: "Completed",
    verifyUrl: "https://www.linkedin.com/in/sagar-shah-389980319/",
  },
  {
    name: "Tata Cybersecurity Job Simulation",
    issuer: "Tata / Forage",
    date: "Completed",
    verifyUrl: "https://www.linkedin.com/in/sagar-shah-389980319/",
  },
];

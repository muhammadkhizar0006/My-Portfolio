export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location?: string;
  type: 'Executive' | 'Leadership' | 'Academic' | 'Volunteer';
  description: string;
  responsibilities?: string[];
  achievements?: string[];
  skills: string[];
  website?: string;
  highlightBadge?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  metrics?: { label: string; value: string }[];
  status: 'Incoming' | 'Graduated';
}

export interface HonorItem {
  id: string;
  title: string;
  category: string;
  date: string;
  issuer: string;
  description: string;
  iconName: string;
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: { name: string; level: string; detail: string }[];
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Muhammad Khizar",
    title: "Queen’s Commerce ’30 | Finance | Investment Banking | Entrepreneurship",
    school: "Smith School of Business at Queen’s University",
    gradYear: "2030",
    email: "mhmd.khizar.hussain@gmail.com",
    schoolEmail: "m.khizar@smith.queensu.ca",
    linkedin: "https://www.linkedin.com/in/muhammadkhizar1/?skipRedirect=true",
    vyronexUrl: "https://www.vyronex.co/",
    bio: "Incoming Bachelor of Commerce student at Smith School of Business at Queen’s University passionate about financial markets, valuation, business strategy, entrepreneurship, and technology.",
    aboutDetailed: "Muhammad Khizar is an incoming Commerce student at Queen’s University focused on building expertise in finance, business strategy, entrepreneurship, and leadership. Combining a strong analytical foundation with entrepreneurial execution as the Founder & CEO of VYRONEX, he is dedicated to mastering financial modeling, business development, and market analysis.",
    stats: [
      { label: "Education", value: "Queen’s Commerce ’30", subtext: "Smith School of Business" },
      { label: "Venture", value: "Founder & CEO @ VYRONEX", subtext: "Digital Design & Strategy" },
      { label: "Focus Areas", value: "Finance + Entrepreneurship", subtext: "IB, Valuation & Growth" }
    ],
    aboutSkills: [
      { title: "Financial Analysis", desc: "Evaluating financial statements, market ratios, and operational drivers." },
      { title: "Valuation", desc: "Understanding DCF models, comparable company analysis, and precedent transactions." },
      { title: "Market Research", desc: "Conducting competitive landscapes, macro trends analysis, and industry diligence." },
      { title: "Leadership", desc: "Leading cross-functional teams, mentorship programs, and event operations." },
      { title: "Business Development", desc: "Client acquisition, pricing strategy, and value proposition alignment." }
    ]
  },
  experiences: [
    {
      id: "vyronex",
      role: "Co-Founder & CEO",
      organization: "VYRONEX",
      period: "May 2026 - Present",
      location: "Canada",
      type: "Executive",
      description: "Founded VYRONEX, a digital agency venture delivering high-impact web design, brand strategy, and web architecture for growth-oriented businesses.",
      responsibilities: [
        "Corporate Strategy & Operations: Directed company formation, long-term roadmap, and operational execution",
        "Financial Modeling & Pricing: Developed unit economics, profit margin targets, and enterprise pricing models",
        "Capital Allocation & Treasury: Managed budgeting, cash flow, reinvestment decisions, and revenue tracking",
        "Strategic Business Development: Led client acquisition, executive pitch presentations, and deal closing"
      ],
      achievements: [
        "Founded VYRONEX as an independent digital architecture venture",
        "Achieved 100% client satisfaction and project completion rate across all initial deployments",
        "Established enterprise pricing structures with recurring retainer options",
        "Streamlined development speed by 60% using AI-integrated design and coding workflows"
      ],
      skills: ["Entrepreneurship", "Corporate Strategy", "Financial Modeling", "Pricing Strategy", "Client Acquisition", "Web Architecture"],
      website: "https://www.vyronex.co/",
      highlightBadge: "Active Venture"
    },
    {
      id: "socrates-club",
      role: "Socrates Club Tutor & Academic Mentor",
      organization: "Summit International School",
      period: "2024 - 2026",
      type: "Academic",
      description: "Selected as a mathematics and calculus tutor supporting advanced high school students in mastering complex quantitative concepts.",
      responsibilities: [
        "1-on-1 Academic Mentorship: Designed customized calculus problem sets and step-by-step concept reviews",
        "Group Problem-Solving Workshops: Facilitated peer calculus and algebra review sessions before exams",
        "Exam Prep & Strategy: Created mock exams, formula reference sheets, and quantitative shortcuts",
        "Academic Progress Tracking: Monitored student quiz grades and assignment mastery over time"
      ],
      achievements: [
        "Led 50+ individual and group tutoring sessions in advanced calculus and mathematics",
        "Provided 80+ total hours of dedicated academic mentorship and peer coaching",
        "Helped students achieve average grade improvements of over 12% across terms",
        "Awarded Senior Academic Peer Tutor recognition for teaching excellence"
      ],
      skills: ["Leadership", "Communication", "Calculus & Advanced Math", "Mentorship", "Quantitative Analysis"],
      highlightBadge: "50+ Sessions / 80+ Hours"
    },
    {
      id: "cs-club",
      role: "Computer Science Club Lead Member",
      organization: "Summit International School",
      period: "2024 - 2026",
      type: "Leadership",
      description: "Explored the intersection of technology and quantitative finance by building financial tools and testing emerging AI workflows.",
      responsibilities: [
        "Financial Analytics Scripting: Built Python scripts for automated data parsing and financial ratio calculations",
        "AI Workflow Research: Evaluated LLMs and generative tools to optimize student productivity and coding speed",
        "Quantitative Problem Solving: Participated in club algorithmic logic challenges and hackathons",
        "Peer Technical Workshops: Co-hosted beginner Python and web development workshops for underclassmen"
      ],
      achievements: [
        "Engineered 3 automated financial analysis scripts in Python for market evaluation",
        "Organized peer workshops on practical AI integration for business & academic workflows",
        "Built interactive quantitative tools and finance calculators for club projects",
        "Recognized for outstanding technical leadership and peer contribution"
      ],
      skills: ["Python", "Financial Tech", "Algorithmic Logic", "AI Tools", "Problem Solving"],
      highlightBadge: "Tech & Quantitative Finance"
    },
    {
      id: "entrepreneurship-lead",
      role: "Entrepreneurship Booth Team Leader",
      organization: "Career Day Leadership Team",
      period: "2025",
      type: "Leadership",
      description: "Led a team of 5 students to organize and execute a high-impact Career Day entrepreneurship showcase for school and community attendees.",
      responsibilities: [
        "Team Leadership & Coordination: Managed a 5-person team through event planning, branding, and execution",
        "Pitch & Presentation Design: Crafted marketing materials, pitch decks, and live interactive displays",
        "Logistics & Event Operations: Oversee booth layout, attendee flow, and guest presentation schedules",
        "Stakeholder Engagement: Liaised with school administrators, alumni mentors, and visiting business leaders"
      ],
      achievements: [
        "Managed end-to-end planning, logistics, marketing, and live execution",
        "Engaged 200+ event visitors with interactive entrepreneurship showcases & live polls",
        "Collected and evaluated 30 actionable business ideas from student attendees",
        "Awarded Top Career Day Booth for highest visitor engagement and organization"
      ],
      skills: ["Team Leadership", "Event Logistics", "Public Speaking", "Strategic Planning", "Project Execution"],
      highlightBadge: "200+ Visitors Engaged"
    },
    {
      id: "volunteer-work",
      role: "Community & School Event Leader",
      organization: "Volunteer Leadership Corps",
      period: "2022 - 2026",
      type: "Volunteer",
      description: "Supported major school galas, conferences, and community events through logistical coordination, attendee registration, and operational support.",
      responsibilities: [
        "Event Operations & Logistics: Coordinated venue seating, stage setup, and audio-visual equipment",
        "Guest Relations & Check-in: Welcomed and assisted 1,000+ visiting parents, alumni, and guest speakers",
        "Timeline Management: Kept event timetables, speaker introductions, and ceremony flows strictly on schedule",
        "Volunteer Coordination: Assisted event directors with assigning duties to student volunteer staff"
      ],
      achievements: [
        "Completed 50+ total volunteer hours across multiple leadership and operational roles",
        "Supported logistics and smooth execution for 8+ major school galas and conferences",
        "Assisted over 1,000+ students, guests, visiting executives, and community members",
        "Received High School Community Service Distinction for leadership and reliability"
      ],
      skills: ["Operations", "Logistics", "Community Leadership", "Team Coordination", "Event Management"],
      highlightBadge: "50+ Volunteer Hours"
    }
  ] as ExperienceItem[],
  education: [
    {
      id: "queens",
      institution: "Smith School of Business at Queen's University",
      degree: "Bachelor of Commerce (Honours)",
      period: "2026 - 2030",
      location: "Kingston, Ontario",
      description: "Premier undergraduate business program in Canada renowned for excellence in finance, investment banking placement, and leadership development.",
      highlights: [
        "Incoming Commerce student focusing on Corporate Finance, Valuation, and Entrepreneurship",
        "Targeting involvement in student-run investment funds and commerce societies",
        "Rigorous curriculum covering Financial Accounting, Managerial Finance, Strategy, and Micro/Macroeconomics"
      ],
      metrics: [
        { label: "Class", value: "Class of 2030" },
        { label: "Focus", value: "Finance & IB" }
      ],
      status: "Incoming"
    },
    {
      id: "summit",
      institution: "Summit International School",
      degree: "High School Diploma",
      period: "2022 - 2026",
      location: "International",
      description: "Academic secondary education with top distinction in calculus, mathematics, business, and science.",
      highlights: [
        "Graduated with Honors",
        "Achieved a 97% Grade 12 Average",
        "Maintained a 91% Cumulative High School Average"
      ],
      metrics: [
        { label: "Grade 12 Avg", value: "97%" },
        { label: "Cumulative Avg", value: "91%" }
      ],
      status: "Graduated"
    }
  ] as EducationItem[],
  honors: [
    {
      id: "academic-honors",
      title: "Academic Honors Recognition",
      category: "Academic Distinction",
      date: "2026",
      issuer: "Summit International School",
      description: "Awarded for exceptional academic performance, maintaining a 97% Grade 12 Average and graduating with high distinction.",
      iconName: "Award"
    },
    {
      id: "ai-innovation",
      title: "Artificial Intelligence Innovation Recognition",
      category: "Technology & Business",
      date: "2025",
      issuer: "Computer Science & Leadership Board",
      description: "Recognized for initiative in exploring AI applications for financial technology, automated workflows, and digital business solutions.",
      iconName: "Zap"
    }
  ] as HonorItem[],
  skillCategories: [
    {
      category: "Finance & Valuation",
      description: "Core analytical frameworks and quantitative modeling methodologies for corporate finance and market evaluation.",
      skills: [
        { name: "Financial Analysis", level: "Advanced", detail: "Three-statement modeling, ratio analysis, revenue forecasting" },
        { name: "Corporate Valuation", level: "Intermediate", detail: "DCF modeling, Trading Comps, Precedent Transactions" },
        { name: "Market & Equity Research", level: "Advanced", detail: "Industry landscapes, competitive positioning, macro analysis" },
        { name: "Excel & Sensitivity Modeling", level: "Advanced", detail: "Financial formulas, data tables, scenario testing" }
      ]
    },
    {
      category: "Business Strategy",
      description: "Strategic execution, growth strategy, value proposition architecture, and market positioning.",
      skills: [
        { name: "Strategic Planning", level: "Advanced", detail: "Business model canvas, competitive positioning, go-to-market" },
        { name: "Pricing Strategy", level: "Advanced", detail: "Unit economics, margin optimization, value alignment" },
        { name: "Client Relations & Negotiation", level: "Advanced", detail: "Executive presentations, pitch books, stakeholder management" },
        { name: "Capital Allocation", level: "Intermediate", detail: "Budgeting, liquidity management, resource deployment" }
      ]
    },
    {
      category: "Venture Operations",
      description: "Venture origination, operational coordination, team leadership, and event execution.",
      skills: [
        { name: "Venture Leadership", level: "Founder", detail: "VYRONEX founder, business operations, corporate governance" },
        { name: "Team Coaching & Mentorship", level: "Advanced", detail: "Academic mentorship, calculus coaching, student leadership" },
        { name: "Event & Project Logistics", level: "Advanced", detail: "Career Day booth management, operational event coordination" },
        { name: "Public Speaking & Pitching", level: "Advanced", detail: "Keynotes, panel moderation, high-stakes presentations" }
      ]
    },
    {
      category: "Technology & AI",
      description: "Technical tools and programming capabilities bridging software engineering with business automation.",
      skills: [
        { name: "Python Programming", level: "Intermediate", detail: "Data parsing, financial calculations, script automation" },
        { name: "Full-Stack Web Architecture", level: "Advanced", detail: "Modern web design, UX architecture, digital solutions" },
        { name: "AI Workflow Integration", level: "Advanced", detail: "LLM prompt engineering, automated workflows, AI productivity" },
        { name: "Algorithmic Problem Solving", level: "Intermediate", detail: "Quantitative reasoning, automated data processing" }
      ]
    }
  ] as SkillCategory[],
  languages: [
    { name: "English", proficiency: "Native / Bilingual", percentage: 100 },
    { name: "Arabic", proficiency: "Professional Working", percentage: 85 },
    { name: "Urdu", proficiency: "Native / Bilingual", percentage: 95 },
    { name: "Hindi", proficiency: "Professional Working", percentage: 80 }
  ]
};

export const PERSONAL_INFO = PORTFOLIO_DATA.personal;
export const EXPERIENCES = PORTFOLIO_DATA.experiences;
export const EDUCATION = PORTFOLIO_DATA.education;
export const HONORS = PORTFOLIO_DATA.honors;
export const SKILL_CATEGORIES = PORTFOLIO_DATA.skillCategories;
export const LANGUAGES = PORTFOLIO_DATA.languages;


import {
  BadgeCheck,
  Binary,
  BookOpenCheck,
  BriefcaseBusiness,
  ClipboardCheck,
  Code2,
  Database,
  GitBranch,
  Layers3,
  LayoutDashboard,
  Lightbulb,
  MessageSquareCode,
  MonitorCog,
  Network,
  ServerCog,
  ShieldCheck,
  Smartphone,
  Users,
  type LucideIcon,
} from 'lucide-react';
import type { ExperienceItem, FocusItem, Project, SkillCategory } from './profile';
import { telehealthAiProjects } from './profile';

export type Language = 'en' | 'th';

type SectionCopy = {
  eyebrow: string;
  title: string;
  description: string;
};

export type LocalizedContent = {
  navigation: { label: string; href: string }[];
  sectionSummaries: { label: string; href: string; description: string }[];
  hero: {
    eyebrow: string;
    summaryTitle: string;
    role: string;
    summary: string;
    viewExperience: string;
    viewProjects: string;
    contactMe: string;
    portfolio: string;
    tagline: string;
  };
  heroHighlights: { title: string; description: string; icon: LucideIcon }[];
  sections: {
    about: SectionCopy;
    skills: SectionCopy;
    experience: SectionCopy;
    projects: SectionCopy;
    certificates: SectionCopy;
    education: SectionCopy;
    contact: SectionCopy;
  };
  labels: {
    contact: string;
    workFocus: string;
    lifecycle: string;
    keyAchievements: string;
    viewCertificate: string;
    viewCertificateImage: string;
    certificatesCount: string;
    providers: string;
    topics: string;
    currentPhase: string;
    previousPhase: string;
    currentProjects: string;
    earlierProjects: string;
    recentCredentials: string;
    earlierCredentials: string;
    archivedCredentials: string;
    sampleProjects: string;
    evidenceFiles: string;
    openFile: string;
    expand: string;
    collapse: string;
    linkedin: string;
    github: string;
    email: string;
    educationEvidence: string;
    academicProjects: string;
    footerBuiltWith: string;
    version: string;
  };
  profile: {
    name: string;
    about: string;
  };
  focusItems: FocusItem[];
  skillCategories: SkillCategory[];
  experiences: ExperienceItem[];
  projects: Project[];
  strengths: { label: string; icon: LucideIcon }[];
  lifecycle: string[];
  education: {
    id: string;
    school: string;
    degree: string;
    period: string;
    grade: string;
    detail: string;
    evidence?: {
      title: string;
      file: string;
    }[];
    academicProjects?: {
      title: string;
      file: string;
    }[];
  }[];
  metrics: { label: string; value: string; icon: LucideIcon }[];
};

const english: LocalizedContent = {
  navigation: [
    { label: 'Home', href: '#top' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Certificates', href: '#certificates' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ],
  sectionSummaries: [
    { label: 'About', href: '#about', description: 'Overview and SDLC focus' },
    { label: 'Skills', href: '#skills', description: 'Core stack by category' },
    { label: 'Experience', href: '#experience', description: 'Timeline and responsibilities' },
    { label: 'Projects', href: '#projects', description: 'Current and previous work' },
    { label: 'Certificates', href: '#certificates', description: 'Recent and earlier credentials' },
    { label: 'Education', href: '#education', description: 'Academic background' },
    { label: 'Contact', href: '#contact', description: 'Professional links' },
  ],
  hero: {
    eyebrow: 'Full Stack Developer',
    summaryTitle: 'Enterprise Software Delivery',
    role: 'Senior Software Developer',
    summary:
      'Senior Software Developer and Team Lead with 16+ years of experience delivering scalable web, backend, and mobile applications across healthcare, finance, and transportation domains.',
    viewExperience: 'View Experience',
    viewProjects: 'View Projects',
    contactMe: 'Contact Me',
    portfolio: 'Portfolio',
    tagline: 'Building smarter systems through AI integration and AI-assisted development.',
  },
  heroHighlights: [
    {
      title: 'Cross-Platform Development',
      description: 'React web apps, .NET Core and Node.js APIs, Android/iOS, React Native, and Flutter.',
      icon: Smartphone,
    },
    {
      title: 'AI Integration & Engineering',
      description: 'Applying AI to software systems and workflows, including code review, error investigation, requirement analysis.',
      icon: Lightbulb,
    },
    {
      title: 'Agile & DevOps Practice',
      description: 'Agile delivery, Azure DevOps CI/CD, code review, release coordination, and production support.',
      icon: ServerCog,
    },
  ],
  sections: {
    about: {
      eyebrow: 'About',
      title: 'Hands-on engineering leadership',
      description: 'Clean implementation, scalable design, and steady delivery across business-critical systems.',
    },
    skills: {
      eyebrow: 'Skills',
      title: 'Technology stack',
      description: 'Grouped by delivery area for quick scanning.',
    },
    experience: {
      eyebrow: 'Experience',
      title: 'Enterprise software timeline',
      description: '16+ years across healthcare, leasing, and transportation technology.',
    },
    projects: {
      eyebrow: 'Projects',
      title: 'Projects by career phase',
      description: 'A clearer split between the current Bumrungrad phase from 2022 onward and earlier enterprise delivery experience up to 2021.',
    },
    certificates: {
      eyebrow: 'Certificates',
      title: 'Certificates by career phase',
      description: 'Recent learning from 2022 onward is separated from earlier awards, training, and professional credentials up to 2021.',
    },
    education: {
      eyebrow: 'Education',
      title: 'Academic background',
      description: 'Information technology management and software-focused foundations.',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Connect',
      description: 'Open to professional conversations about software delivery, healthcare technology, engineering leadership, and AI-assisted development.',
    },
  },
  labels: {
    contact: 'Contact',
    workFocus: 'Work Focus',
    lifecycle: 'Full SDLC Coverage',
    keyAchievements: 'Key Achievements',
    viewCertificate: 'View PDF',
    viewCertificateImage: 'View Certificate',
    certificatesCount: 'Certificates',
    providers: 'Providers',
    topics: 'Topics',
    currentPhase: '2022+ · Bumrungrad',
    previousPhase: 'Up to 2021 · Previous',
    currentProjects: 'Current Projects',
    earlierProjects: 'Earlier Sample Projects',
    recentCredentials: 'Recent Certificates',
    earlierCredentials: 'Earlier Credentials',
    archivedCredentials: 'Archived Credentials',
    sampleProjects: 'Sample Projects',
    evidenceFiles: 'Evidence Files',
    openFile: 'Open File',
    expand: 'Expand',
    collapse: 'Collapse',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    email: 'Email',
    educationEvidence: 'Education Evidence',
    academicProjects: 'Academic Projects',
    footerBuiltWith: 'Built with React, Vite, TypeScript, Tailwind CSS, and GitHub Pages.',
    version: 'Version',
  },
  profile: {
    name: 'Jakapan Kanta',
    about:
      'I specialize in C#, .NET, ASP.NET MVC, .NET Core APIs, Node.js, React, Angular, and Android development. I work across the full software development lifecycle: Requirements, Planning, Designing, Coding, Testing, Monitoring, Controlling, Reporting, Supporting, and Coordinating. My work balances hands-on engineering, architecture, documentation, team leadership, and continuous improvement through modern tools and AI-assisted development.',
  },
  focusItems: [
    { label: 'Coding', value: 70, icon: Code2 },
    { label: 'Design & Documentation', value: 20, icon: BookOpenCheck },
    { label: 'Lead & Support', value: 10, icon: Users },
  ],
  skillCategories: [
    { id: 'backend', title: 'Backend', skills: ['C#.NET', '.NET Core API', 'ASP.NET MVC', 'Node.js'] },
    { id: 'frontend', title: 'Frontend', skills: ['React', 'ASP.Net', 'Angular', 'TypeScript', 'jQuery', 'JavaScript', 'Bootstrap', 'Tailwind CSS', 'CSS'] },
    { id: 'mobile', title: 'Mobile', skills: ['Android Kotlin', 'React Native', 'Flutter', 'iOS Swift'] },
    { id: 'devops-cloud', title: 'DevOps & Cloud', skills: ['Azure', 'CI/CD', 'TeamCity', 'Octopus', 'GitHub Actions', 'Docker', 'Kubernetes'] },
    { id: 'database-reporting', title: 'Database & Reporting', skills: ['Microsoft SQL Server', 'PostgreSQL', 'MongoDB', 'SQLite', 'Crystal Reports', 'RDLC', 'SSRS'] },
    { id: 'quality-process', title: 'Quality & Process', skills: ['Agile', 'Scrum', 'Jira', 'Code Review', 'SonarQube', 'Selenium', 'UML'] },
    { id: 'ui-frameworks', title: 'UI Frameworks', skills: ['Telerik', 'DevExpress', 'Kendo UI', 'MDBootstrap', 'jQuery UI'] },
    { id: 'architecture', title: 'Architecture', skills: ['System Design', 'Database Design', 'Scalable APIs', 'Monitoring', 'Production Support'] },
  ],
  experiences: [
    {
      company: 'Bumrungrad International Hospital',
      role: 'Senior Software Developer',
      period: 'Oct 2021 - Present',
      location: 'Bangkok City, Thailand · Hybrid',
      business: 'Hospital, focused on Telemedicine',
      summary:
        'Build and maintain telemedicine capabilities across API, web, Android, and iOS platforms while supporting Agile delivery, Azure integration, and production-grade healthcare workflows.',
      achievements: [
        'Delivered telemedicine workflows across API, web, Android, and iOS channels.',
        'Integrated Azure-backed healthcare communication and operational support.',
        'Supported Agile delivery with production monitoring and issue resolution.',
      ],
      technologies: ['.NET Core API', 'React', 'Android Kotlin', 'iOS Swift', 'Azure', 'SQL', 'Node.js', 'GitHub', 'Jira'],
    },
    {
      company: 'Honda Leasing (Thailand) Co., Ltd.',
      role: 'Senior Web Developer',
      period: 'Mar 2015 - Oct 2021',
      location: 'Bangkok City, Thailand · On-site',
      business: 'Hire purchase and leasing',
      summary:
        'Led SDLC activities including requirements, planning, design, coding, testing, monitoring, reporting, support, coordination, system architecture, database design, and delivery process improvements.',
      achievements: [
        'Led full SDLC delivery from requirements through support and reporting.',
        'Improved delivery process with Docker, Kubernetes, CI/CD, TeamCity, and Octopus.',
        'Strengthened quality practices with code review, SonarQube, Selenium, and Agile ceremonies.',
      ],
      technologies: ['.NET Core', 'C#', 'ASP.NET', 'jQuery', 'MSSQL', 'Docker', 'Kubernetes', 'CI/CD', 'TeamCity', 'Octopus', 'SonarQube', 'Selenium'],
    },
    {
      company: 'Onelink Technology',
      role: 'Senior Programmer',
      period: 'Jul 2013 - Mar 2015',
      location: 'Bangkok City, Thailand · On-site',
      business: 'Transportation management and GPS tracking',
      summary:
        'Analyzed customer needs, designed databases, developed tracking systems, coordinated UAT, supported operations, and resolved production issues for GPS and transportation management platforms.',
      achievements: [
        'Designed database-backed GPS tracking and transportation management features.',
        'Coordinated UAT with customers and prepared systems for operations handover.',
        'Resolved production issues through analysis, team coordination, and user support.',
      ],
      technologies: ['C#', 'ASP.NET MVC', 'PostgreSQL', 'Google Maps API', 'DevExpress', 'SQLite', '.NET Framework'],
    },
  ],
  projects: [
    {
      title: 'Telehealth / Telemedicine Platform',
      description: 'Healthcare delivery platform supporting remote consultation workflows across web, backend API, Android, iOS, and Azure services.',
      role: 'Developed and maintained telemedicine features across web, APIs, and mobile apps.',
      impact: 'The demos show appointment booking and video consultations for patients and hospital staff.',
      technologies: ['.NET Core API', 'React', 'Android Kotlin', 'iOS Swift', 'Azure'],
      icon: MonitorCog,
      links: [
        { title: 'React Telemed Hospital', url: 'video/React_Telemed_Hospital.mp4', type: 'video' },
        { title: 'React Telemed Patient', url: 'video/React_Telemed_Patient.mp4', type: 'video' },
        { title: 'Android Telemed Video Call', url: 'video/Android_Telemed_Video_Call.mp4', type: 'video' },
        { title: 'Android Telemed Booking', url: 'video/Android_Telemed_Booking_Appointment.mp4', type: 'video' },
      ],
    },
    {
      title: 'Code Review Pilot AI',
      description: 'AI-assisted engineering workflow using tools such as Codex, Cursor, and ChatGPT to improve review quality and developer productivity.',
      role: 'Developed a pilot for integrating AI-assisted analysis into the code review workflow.',
      impact: 'The live demo shows how reviewers can use AI-assisted analysis as part of their review.',
      technologies: ['React Native', 'Expo', 'Node.js', 'NestJS', 'Prisma', 'PostgreSQL', 'OpenAI', 'GitHub OAuth'],
      icon: MessageSquareCode,
      links: [{ title: 'Live Demo', url: 'https://ligerking007.github.io/CodeReviewPilotAI', type: 'demo' }],
    },
    {
      title: 'Dev Pilot AI',
      description: 'AI-assisted developer workspace focused on planning, coding support, review flow, and delivery productivity.',
      impact: 'Shows practical AI workflow support for software development and day-to-day engineering execution.',
      technologies: ['Flutter', 'Dart', 'Riverpod', 'Hive', 'OpenAI API', 'GitHub Actions', 'GitHub Pages'],
      icon: Code2,
      links: [{ title: 'Live Demo', url: 'https://ligerking007.github.io/DevPilotAI/', type: 'demo' }],
    },
    {
      title: 'Automate Test Pilot AI',
      description: 'AI-assisted test automation pilot for exploring quality workflows, test planning, and automated verification support.',
      impact: 'Demonstrates how AI can accelerate test design and strengthen software quality practices.',
      technologies: ['Playwright', 'TypeScript', 'Node.js', 'OpenAI API', 'Applitools Eyes', 'GitHub Actions', 'GitHub Pages'],
      icon: ClipboardCheck,
      links: [{ title: 'Live Demo', url: 'https://ligerking007.github.io/AutomateTestPilotAI/', type: 'demo' }],
    },
    ...telehealthAiProjects,
  ],
  strengths: [
    { label: '16+ years building production software', icon: BriefcaseBusiness },
    { label: 'Healthcare, finance, and transportation domain experience', icon: Layers3 },
    { label: 'Hands-on team leadership in Agile environments', icon: Users },
    { label: 'System architecture and database design', icon: Network },
    { label: 'Code review, testing, and maintainability focus', icon: ShieldCheck },
    { label: 'Modern delivery with CI/CD, Docker, Kubernetes, and Azure', icon: GitBranch },
  ],
  lifecycle: ['Requirements', 'Planning', 'Designing', 'Coding', 'Testing', 'Monitoring', 'Controlling', 'Reporting', 'Supporting', 'Coordinating'],
  education: [
    {
      id: 'masters',
      school: 'National Institute of Development Administration (NIDA)',
      degree: "Master's degree, Information Technology Management",
      period: 'Jan 2012 - Jun 2014',
      grade: 'GPA 3.53',
      detail: 'Job portal project, NoSQL',
      evidence: [
        { title: 'Qualification', file: 'before2021/certificates/3-masters/masters-qualification-en.jpg' },
        { title: 'Transcript', file: 'before2021/certificates/3-masters/masters-transcript1.jpg' },
      ],
      academicProjects: [
        { title: 'Job Portal', file: 'before2021/sampleprojects/2-university/6-nosql-csharp-net-mastersdegree/1-jobportal.pdf' },
        { title: 'Job Portal IS Report', file: 'before2021/sampleprojects/2-university/6-nosql-csharp-net-mastersdegree/2-jobportal-is-report.pdf' },
        { title: 'SaaS Research', file: 'before2021/sampleprojects/2-university/6-nosql-csharp-net-mastersdegree/3-saas-research.pdf' },
      ],
    },
    {
      id: 'bachelors',
      school: "King Mongkut's Institute of Technology Ladkrabang (KMITL)",
      degree: "Bachelor's degree, Information Technology",
      period: 'May 2006 - May 2010',
      grade: 'GPA 3.07',
      detail: 'Mutual fund portal management project',
      evidence: [
        { title: 'Qualification', file: 'before2021/certificates/4-bachelors/bachelors-qualification.jpg' },
        { title: 'Transcript', file: 'before2021/certificates/4-bachelors/bachelors-transcript.jpg' },
      ],
      academicProjects: [
        { title: 'Mutual Fund Portal', file: 'before2021/sampleprojects/2-university/7-mutualfund-php-bachelorsdegree/mutualfund.pdf' },
        { title: 'E-Book Sales Online', file: 'before2021/sampleprojects/2-university/8-ebook-jsp-bachelorsdegree/e-book-sales-online.pdf' },
      ],
    },
  ],
  metrics: [
    { label: 'Years Experience', value: '16+', icon: BadgeCheck },
    { label: 'Primary Stack', value: '.NET', icon: Binary },
    { label: 'Delivery Model', value: 'Agile', icon: ClipboardCheck },
    { label: 'Data & APIs', value: 'SQL', icon: Database },
    { label: 'UI Delivery', value: 'React', icon: LayoutDashboard },
    { label: 'Innovation', value: 'AI Tools', icon: Lightbulb },
  ],
};

const thai: LocalizedContent = {
  navigation: [
    { label: 'หน้าแรก', href: '#top' },
    { label: 'เกี่ยวกับ', href: '#about' },
    { label: 'ทักษะ', href: '#skills' },
    { label: 'ประสบการณ์', href: '#experience' },
    { label: 'โปรเจกต์', href: '#projects' },
    { label: 'ใบรับรอง', href: '#certificates' },
    { label: 'การศึกษา', href: '#education' },
    { label: 'ติดต่อ', href: '#contact' },
  ],
  sectionSummaries: [
    { label: 'เกี่ยวกับ', href: '#about', description: 'ภาพรวมและบทบาทใน SDLC' },
    { label: 'ทักษะ', href: '#skills', description: 'เทคโนโลยีหลักตามหมวดงาน' },
    { label: 'ประสบการณ์', href: '#experience', description: 'เส้นทางงานและความรับผิดชอบ' },
    { label: 'โปรเจกต์', href: '#projects', description: 'งานปัจจุบันและงานก่อนหน้า' },
    { label: 'ใบรับรอง', href: '#certificates', description: 'หลักสูตรล่าสุดและก่อนหน้า' },
    { label: 'การศึกษา', href: '#education', description: 'ประวัติการศึกษา' },
    { label: 'ติดต่อ', href: '#contact', description: 'ช่องทาง professional' },
  ],
  hero: {
    eyebrow: 'นักพัฒนาซอฟต์แวร์ที่ทำงานได้ครบวงจร',
    summaryTitle: 'การส่งมอบซอฟต์แวร์ระดับองค์กร',
    role: 'นักพัฒนาซอฟต์แวร์อาวุโส',
    summary:
      'นักพัฒนาซอฟต์แวร์อาวุโส และหัวหน้าทีมที่มีประสบการณ์มากกว่า 16 ปี ในการพัฒนาเว็บ ส่วนหลังบ้าน และแอปพลิเคชันมือถือ สำหรับธุรกิจ การดูแลสุขภาพ การเงิน และการขนส่ง',
    viewExperience: 'ดูประสบการณ์',
    viewProjects: 'ดูโปรเจกต์',
    contactMe: 'ติดต่อฉัน',
    portfolio: 'ผลงาน',
    tagline: 'สร้างระบบที่ชาญฉลาดขึ้น ด้วยการเชื่อมต่อ AI และการใช้ AI ช่วยพัฒนา',
  },
  heroHighlights: [
    {
      title: 'การพัฒนาหลายแพลตฟอร์ม',
      description: 'React web apps, .NET Core และ Node.js APIs, Android/iOS, React Native และ Flutter',
      icon: Smartphone,
    },
    {
      title: 'การเชื่อมต่อ AI และงานวิศวกรรมซอฟต์แวร์',
      description: 'ประยุกต์ใช้ AI กับระบบและ workflow เช่น review code, วิเคราะห์ error, วิเคราะห์ requirement',
      icon: Lightbulb,
    },
    {
      title: 'แนวทางปฏิบัติแบบ Agile และ DevOps',
      description: 'Agile delivery, Azure DevOps CI/CD, Code review, Release coordination และ Production support',
      icon: ServerCog,
    },
  ],
  sections: {
    about: {
      eyebrow: 'เกี่ยวกับ',
      title: 'ผู้นำในการพัฒนาระบบ',
      description: 'เน้นโค้ดที่ดูแลต่อได้ ออกแบบระบบให้ขยายได้ และส่งมอบงานสำคัญของธุรกิจอย่างสม่ำเสมอ',
    },
    skills: {
      eyebrow: 'ทักษะ',
      title: 'ชุดเทคโนโลยี',
      description: 'จัดกลุ่มตามลักษณะงานเพื่อให้อ่านและประเมินได้เร็ว',
    },
    experience: {
      eyebrow: 'ประสบการณ์',
      title: 'เส้นทางงานซอฟต์แวร์ระดับองค์กร',
      description: 'ประสบการณ์ 16+ ปีใน Healthcare, Leasing และ Transportation Technology',
    },
    projects: {
      eyebrow: 'โปรเจกต์',
      title: 'ผลงานตามช่วงอาชีพ',
      description: 'แยกงานช่วง Bumrungrad ตั้งแต่ปี 2022 ขึ้นไป ออกจากงานองค์กรและตัวอย่างผลงานช่วงก่อนถึงปี 2021',
    },
    certificates: {
      eyebrow: 'ใบรับรอง',
      title: 'ใบรับรองตามช่วงอาชีพ',
      description: 'แยกใบรับรองและการเรียนรู้ตั้งแต่ปี 2022 ขึ้นไป ออกจากรางวัล การอบรม และหลักฐานวิชาชีพช่วงก่อนถึงปี 2021',
    },
    education: {
      eyebrow: 'การศึกษา',
      title: 'ประวัติการศึกษา',
      description: 'พื้นฐานด้าน Information Technology Management และ Software-focused IT',
    },
    contact: {
      eyebrow: 'ติดต่อ',
      title: 'ช่องทางติดต่อ',
      description: 'ยินดีพูดคุยเรื่องงานพัฒนาซอฟต์แวร์ Healthcare technology, Engineering leadership และการใช้ AI ช่วยพัฒนา',
    },
  },
  labels: {
    contact: 'ติดต่อ',
    workFocus: 'สัดส่วนงานที่โฟกัส',
    lifecycle: 'ครอบคลุม Full SDLC',
    keyAchievements: 'ผลงานสำคัญ',
    viewCertificate: 'ดูไฟล์ PDF',
    viewCertificateImage: 'ดูใบรับรอง',
    certificatesCount: 'ใบรับรอง',
    providers: 'ผู้ให้บริการ',
    topics: 'หมวดหมู่',
    currentPhase: '2022+ · Bumrungrad',
    previousPhase: 'ถึงปี 2021 · ก่อนหน้า',
    currentProjects: 'โปรเจกต์ช่วงปัจจุบัน',
    earlierProjects: 'ตัวอย่างโปรเจกต์ก่อนหน้า',
    recentCredentials: 'ใบรับรองล่าสุด',
    earlierCredentials: 'ใบรับรองและหลักฐานก่อนหน้า',
    archivedCredentials: 'หลักฐานเดิม',
    sampleProjects: 'ตัวอย่างโปรเจกต์',
    evidenceFiles: 'ไฟล์ประกอบ',
    openFile: 'เปิดไฟล์',
    expand: 'ขยาย',
    collapse: 'ย่อ',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    email: 'Email',
    educationEvidence: 'หลักฐานการศึกษา',
    academicProjects: 'โปรเจกต์การศึกษา',
    footerBuiltWith: 'สร้างด้วย React, Vite, TypeScript, Tailwind CSS และ GitHub Pages',
    version: 'เวอร์ชัน',
  },
  profile: {
    name: 'จักรพันธ์ กันตา',
    about:
      'ผมเชี่ยวชาญ C#, .NET, ASP.NET MVC, .NET Core API, Node.js, React, Angular และ Android Development มีประสบการณ์ทำงานครอบคลุม Full SDLC ตั้งแต่ Requirements, Planning, Designing, Coding, Testing, Monitoring, Controlling, Reporting, Supporting และ Coordinating โดยทำงานผสมระหว่าง Hands-on coding, System architecture, Documentation, Team leadership และการนำเครื่องมือสมัยใหม่รวมถึง AI-assisted development มาเพิ่มคุณภาพและประสิทธิภาพในการส่งมอบงาน',
  },
  focusItems: [
    { label: 'เขียนโค้ด', value: 70, icon: Code2 },
    { label: 'ออกแบบและทำเอกสาร', value: 20, icon: BookOpenCheck },
    { label: 'นำทีมและสนับสนุนงาน', value: 10, icon: Users },
  ],
  skillCategories: [
    { id: 'backend', title: 'Backend', skills: english.skillCategories[0].skills },
    { id: 'frontend', title: 'Frontend', skills: english.skillCategories[1].skills },
    { id: 'mobile', title: 'Mobile', skills: english.skillCategories[2].skills },
    { id: 'devops-cloud', title: 'DevOps และ Cloud', skills: english.skillCategories[3].skills },
    { id: 'database-reporting', title: 'Database และ Reporting', skills: english.skillCategories[4].skills },
    { id: 'quality-process', title: 'Quality และ Process', skills: english.skillCategories[5].skills },
    { id: 'ui-frameworks', title: 'UI Frameworks', skills: english.skillCategories[6].skills },
    { id: 'architecture', title: 'Architecture', skills: english.skillCategories[7].skills },
  ],
  experiences: [
    {
      company: 'Bumrungrad International Hospital',
      role: 'นักพัฒนาซอฟต์แวร์อาวุโส',
      period: 'ต.ค. 2021 - ปัจจุบัน',
      location: 'กรุงเทพมหานคร ประเทศไทย · Hybrid',
      business: 'ธุรกิจโรงพยาบาล เน้น Telemedicine',
      summary:
        'พัฒนาและดูแล Telemedicine capabilities ทั้ง API, Web, Android และ iOS พร้อมสนับสนุน Agile delivery, Azure integration และ production-grade healthcare workflows',
      achievements: [
        'ส่งมอบ Telemedicine workflows ครอบคลุม API, Web, Android และ iOS',
        'เชื่อมต่อ Azure-backed healthcare communication และดูแลงาน operation support',
        'สนับสนุน Agile delivery พร้อม monitoring และแก้ปัญหา production issue',
      ],
      technologies: english.experiences[0].technologies,
    },
    {
      company: 'Honda Leasing (Thailand) Co., Ltd.',
      role: 'นักพัฒนาเว็บอาวุโส',
      period: 'มี.ค. 2015 - ต.ค. 2021',
      location: 'กรุงเทพมหานคร ประเทศไทย · On-site',
      business: 'ธุรกิจ Hire Purchase และ Leasing',
      summary:
        'ดูแลงาน SDLC ตั้งแต่ requirements, planning, design, coding, testing, monitoring, reporting, support, coordination รวมถึง system architecture, database design และ process improvement',
      achievements: [
        'นำทีมส่งมอบงาน Full SDLC ตั้งแต่ requirement จนถึง support และ reporting',
        'ปรับปรุง delivery process ด้วย Docker, Kubernetes, CI/CD, TeamCity และ Octopus',
        'ยกระดับคุณภาพงานด้วย code review, SonarQube, Selenium และ Agile ceremonies',
      ],
      technologies: english.experiences[1].technologies,
    },
    {
      company: 'Onelink Technology',
      role: 'โปรแกรมเมอร์อาวุโส',
      period: 'ก.ค. 2013 - มี.ค. 2015',
      location: 'กรุงเทพมหานคร ประเทศไทย · On-site',
      business: 'ระบบจัดการขนส่งและ GPS tracking',
      summary:
        'วิเคราะห์ความต้องการลูกค้า ออกแบบฐานข้อมูล พัฒนาระบบ tracking ประสานงาน UAT ส่งมอบให้ operation team และแก้ปัญหา production',
      achievements: [
        'ออกแบบฟีเจอร์ GPS tracking และ transportation management ที่ใช้ database เป็นแกนหลัก',
        'ประสานงาน UAT กับลูกค้าและเตรียมระบบสำหรับ operation handover',
        'วิเคราะห์และแก้ปัญหา production ผ่านการประสานงานทีมและ user support',
      ],
      technologies: english.experiences[2].technologies,
    },
  ],
  projects: [
    {
      title: 'Telehealth / Telemedicine Platform',
      description: 'แพลตฟอร์ม Healthcare สำหรับ remote consultation ครอบคลุม Web, Backend API, Android, iOS และ Azure services',
      role: 'พัฒนาและดูแลฟีเจอร์แพทย์ทางไกลบนเว็บ API และแอปมือถือ',
      impact: 'วิดีโอตัวอย่างแสดงการจองนัดหมายและการปรึกษาผ่านวิดีโอสำหรับผู้ป่วยและเจ้าหน้าที่โรงพยาบาล',
      technologies: english.projects[0].technologies,
      icon: MonitorCog,
      links: [
        { title: 'วิดีโอ React Telemed ฝั่งโรงพยาบาล', url: 'video/React_Telemed_Hospital.mp4', type: 'video' },
        { title: 'วิดีโอ React Telemed ฝั่งผู้ป่วย', url: 'video/React_Telemed_Patient.mp4', type: 'video' },
        { title: 'วิดีโอ Android Telemed Call', url: 'video/Android_Telemed_Video_Call.mp4', type: 'video' },
        { title: 'วิดีโอ Android Telemed Booking', url: 'video/Android_Telemed_Booking_Appointment.mp4', type: 'video' },
      ],
    },
    {
      title: 'Code Review Pilot AI',
      description: 'Workflow สำหรับ AI-assisted engineering โดยใช้ Codex, Cursor และ ChatGPT เพื่อเพิ่มคุณภาพ review และ productivity',
      role: 'พัฒนาโครงการนำร่องเพื่อนำการวิเคราะห์ด้วย AI มาใช้ในขั้นตอนตรวจสอบโค้ด',
      impact: 'เดโมแสดงวิธีที่ผู้ตรวจสอบนำผลวิเคราะห์จาก AI มาใช้ประกอบการตรวจโค้ด',
      technologies: english.projects[1].technologies,
      icon: MessageSquareCode,
      links: [{ title: 'ดูเดโม', url: 'https://ligerking007.github.io/CodeReviewPilotAI', type: 'demo' }],
    },
    {
      title: 'Dev Pilot AI',
      description: 'พื้นที่ทดลอง AI-assisted developer workspace สำหรับ planning, coding support, review flow และ productivity',
      impact: 'แสดงแนวทางใช้ AI สนับสนุน workflow การพัฒนา software ในงานจริง',
      technologies: english.projects[2].technologies,
      icon: Code2,
      links: [{ title: 'ดูเดโม', url: 'https://ligerking007.github.io/DevPilotAI/', type: 'demo' }],
    },
    {
      title: 'Automate Test Pilot AI',
      description: 'พื้นที่ทดลอง AI-assisted test automation สำหรับ quality workflow, test planning และ automated verification',
      impact: 'แสดงแนวทางใช้ AI ช่วยออกแบบการทดสอบและยกระดับ software quality',
      technologies: english.projects[3].technologies,
      icon: ClipboardCheck,
      links: [{ title: 'ดูเดโม', url: 'https://ligerking007.github.io/AutomateTestPilotAI/', type: 'demo' }],
    },
    {
      ...telehealthAiProjects[0],
      description: 'ใช้ AI สรุปเหตุการณ์จากไทม์ไลน์ของนัดหมายแพทย์ทางไกลแต่ละรายการ',
      impact: 'ระบบใช้กฎกำหนดระดับความรุนแรง ส่วน AI สรุปเหตุการณ์สำคัญ ผลกระทบ และสถานะการแก้ไข',
    },
    {
      ...telehealthAiProjects[1],
      description: 'ใช้ AI สรุปประสบการณ์และความคิดเห็นของลูกค้าในแต่ละนัดหมายแพทย์ทางไกล',
      impact: 'รวมเหตุการณ์ในนัดหมาย คะแนนแบบสำรวจ และความคิดเห็น เพื่อแยกคำชมและข้อร้องเรียน',
    },
    {
      ...telehealthAiProjects[2],
      description: 'ใช้ AI โทรด้วยเสียงแบบเรียลไทม์เพื่อเตือนให้ผู้ป่วยยืนยันนัดหมายในแอป BH',
      impact: 'ผู้ป่วยตอบเป็นภาษาไทยหรืออังกฤษได้ และยืนยันนัดหมายด้วยตนเองในแอป',
    },
  ],
  strengths: [
    { label: 'ประสบการณ์ 16+ ปีในการสร้าง production software', icon: BriefcaseBusiness },
    { label: 'มีประสบการณ์ใน Healthcare, Finance และ Transportation', icon: Layers3 },
    { label: 'นำทีมใน Agile environment พร้อมลงมือพัฒนาเอง', icon: Users },
    { label: 'ออกแบบ System architecture และ Database design', icon: Network },
    { label: 'ให้ความสำคัญกับ Code review, Testing และ Maintainability', icon: ShieldCheck },
    { label: 'ส่งมอบงานด้วย CI/CD, Docker, Kubernetes และ Azure', icon: GitBranch },
  ],
  lifecycle: ['เก็บความต้องการ', 'วางแผน', 'ออกแบบ', 'เขียนโค้ด', 'ทดสอบ', 'ติดตามระบบ', 'ควบคุมงาน', 'รายงานผล', 'สนับสนุนผู้ใช้', 'ประสานงาน'],
  education: [
    {
      id: 'masters',
      school: 'สถาบันบัณฑิตพัฒนบริหารศาสตร์ (NIDA)',
      degree: 'ปริญญาโท สาขาการจัดการเทคโนโลยีสารสนเทศ',
      period: 'ม.ค. 2012 - มิ.ย. 2014',
      grade: 'เกรดเฉลี่ย 3.53',
      detail: 'โปรเจกต์ Job Portal และ NoSQL',
      evidence: [
        { title: 'ปริญญาโท', file: 'before2021/certificates/3-masters/masters-qualification-en.jpg' },
        { title: 'ใบเกรด', file: 'before2021/certificates/3-masters/masters-transcript1.jpg' },
      ],
      academicProjects: [
        { title: 'ระบบ Job Portal', file: 'before2021/sampleprojects/2-university/6-nosql-csharp-net-mastersdegree/1-jobportal.pdf' },
        { title: 'รายงาน IS ระบบ Job Portal', file: 'before2021/sampleprojects/2-university/6-nosql-csharp-net-mastersdegree/2-jobportal-is-report.pdf' },
        { title: 'งานวิจัย SaaS', file: 'before2021/sampleprojects/2-university/6-nosql-csharp-net-mastersdegree/3-saas-research.pdf' },
      ],
    },
    {
      id: 'bachelors',
      school: 'สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง (KMITL)',
      degree: 'ปริญญาตรี สาขาเทคโนโลยีสารสนเทศ',
      period: 'พ.ค. 2006 - พ.ค. 2010',
      grade: 'เกรดเฉลี่ย 3.07',
      detail: 'โปรเจกต์ระบบจัดการกองทุนรวม',
      evidence: [
        { title: 'ปริญญาตรี', file: 'before2021/certificates/4-bachelors/bachelors-qualification.jpg' },
        { title: 'ใบเกรด', file: 'before2021/certificates/4-bachelors/bachelors-transcript.jpg' },
      ],
      academicProjects: [
        { title: 'ระบบ Mutual Fund Portal', file: 'before2021/sampleprojects/2-university/7-mutualfund-php-bachelorsdegree/mutualfund.pdf' },
        { title: 'ระบบขาย E-Book Online', file: 'before2021/sampleprojects/2-university/8-ebook-jsp-bachelorsdegree/e-book-sales-online.pdf' },
      ],
    },
  ],
  metrics: [
    { label: 'ประสบการณ์', value: '16+ ปี', icon: BadgeCheck },
    { label: 'เทคโนโลยีหลัก', value: '.NET', icon: Binary },
    { label: 'รูปแบบการทำงาน', value: 'Agile', icon: ClipboardCheck },
    { label: 'ข้อมูลและ API', value: 'SQL', icon: Database },
    { label: 'งาน UI', value: 'React', icon: LayoutDashboard },
    { label: 'นวัตกรรม', value: 'AI Tools', icon: Lightbulb },
  ],
};

export const localizedContent: Record<Language, LocalizedContent> = {
  en: english,
  th: thai,
};

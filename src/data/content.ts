export interface NavLink {
  label: string;
  href: string;
  sectionId: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  padZero?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tech: string[];
  category: 'AI & GenAI' | 'Full Stack' | 'IoT & Mobile' | 'Gamification';
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  date?: string;
  featured?: boolean;
}

export interface FeatureChip {
  emoji: string;
  title: string;
  description: string;
}

export interface SkillItem {
  name: string;
  category: 'Programming' | 'Web & Creative' | 'AI & Data' | 'Cloud & Tools';
  accentColor?: string;
}

export interface TimelineItem {
  id: string;
  type: 'experience' | 'education';
  organization: string;
  roleOrDegree: string;
  period: string;
  location?: string;
  metric?: string;
  highlights: string[];
}

export interface AchievementItem {
  title: string;
  issuer: string;
  type: 'Award' | 'Certification' | 'Program';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SocialLink {
  name: 'GitHub' | 'LinkedIn' | 'Instagram' | 'Twitter' | 'Email';
  url: string;
  handle: string;
}

export interface PortfolioContent {
  meta: {
    wordmark: string;
    name: string;
    title: string;
    tagline: string;
    availabilityBadge: string;
    locationLabel: string;
    locationSublabel: string;
    email: string;
    academicEmail: string;
    phone: string;
    resumeUrl: string;
    resumeFileName: string;
    githubUsername: string;
    codingStartDate: string | null; // TODO: Confirm exact date (ISO string, e.g. '2024-06-01T00:00:00+05:30') for live counter
    calComUrl: string | null; // TODO: Add Cal.com booking URL if available
    formspreeEndpoint: string | null; // TODO: Add Formspree endpoint or configure Resend API key
  };
  nav: {
    links: NavLink[];
    ctaLabel: string;
    ctaHref: string;
  };
  hero: {
    badges: { text: string; variant: 'accent' | 'secondary' }[];
    headingLine1: string;
    headingLine2: string;
    paragraphs: string[];
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; action: 'resume' };
    image: string;
    imageAlt: string;
    floatingTagTitle: string;
    floatingTagSubtitle: string;
  };
  about: {
    heading: string;
    paragraphs: string[];
    quote: string;
    avatarImage: string;
    avatarAlt: string;
    stats: StatItem[];
  };
  projectsSection: {
    eyebrow: string;
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    githubAllUrl: string;
    items: ProjectItem[];
  };
  features: FeatureChip[];
  skillsSection: {
    heading: string;
    subtitle: string;
    marqueeText: string;
    items: SkillItem[];
  };
  timeline: {
    heading: string;
    subtitle: string;
    items: TimelineItem[];
    achievements: AchievementItem[];
  };
  counterWidget: {
    eyebrow: string;
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    mode: 'coding-uptime' | 'availability';
  };
  faq: {
    headingTop: string;
    headingHighlight: string;
    items: FaqItem[];
  };
  contact: {
    heading: string;
    subtitle: string;
    badgeText: string;
    bookCallLabel: string;
  };
  footer: {
    blurb: string;
    copyright: string;
    usefulLinks: { label: string; href: string }[];
  };
  socials: SocialLink[];
}

export const PORTFOLIO_CONTENT: PortfolioContent = {
  meta: {
    wordmark: 'ARVIND.',
    name: 'Arvind Kumar',
    title: 'Creative Technologist',
    tagline: 'Full Stack Developer | Data Scientist | GenAI & IoT Innovator',
    availabilityBadge: 'Open to work · Creative Technologist',
    locationLabel: 'IIT Patna', // TODO: Confirm preferred floating tag title (e.g. "IIT Patna" or "Open to Remote")
    locationSublabel: 'Patna, Bihar', // TODO: Confirm location
    email: 'arvind2005india@gmail.com',
    academicEmail: 'arvind24a12res144@iitp.ac.in',
    phone: '+91-7667181474',
    resumeUrl: '/assets/Arvind_IIT_Patna_Resume.pdf',
    resumeFileName: 'Arvind_Kumar_Resume.pdf',
    githubUsername: 'arvind05kumar',
    codingStartDate: '2024-06-01T00:00:00+05:30', // TODO: Confirm your exact coding start date (defaulted to Jun 2024 from resume)
    calComUrl: null, // TODO: Provide your Cal.com booking URL (e.g. 'https://cal.com/your-handle')
    formspreeEndpoint: null, // TODO: Provide Formspree form ID/URL or Resend key in .env.local
  },
  nav: {
    links: [
      { label: 'About', href: '#about', sectionId: 'about' },
      { label: 'Projects', href: '#projects', sectionId: 'projects' },
      { label: 'Experience', href: '#experience', sectionId: 'experience' },
      { label: 'FAQ', href: '#faq', sectionId: 'faq' },
      { label: 'Contact', href: '#contact', sectionId: 'contact' },
    ],
    ctaLabel: 'Hire Me',
    ctaHref: '#contact',
  },
  hero: {
    badges: [
      { text: 'OPEN TO WORK', variant: 'accent' },
      { text: 'CREATIVE TECHNOLOGIST', variant: 'secondary' },
    ],
    headingLine1: "Hi, I'm",
    headingLine2: 'Arvind Kumar',
    paragraphs: [
      'I am a multidisciplinary technologist who bridges the gap between functional code and aesthetic design. With a deep understanding of AI, I leverage modern tools to build systems that are not just efficient but intelligent.',
      'Full Stack Developer, Data Scientist, and GenAI & IoT Innovator — currently pursuing B.Sc (Hons.) in Computer Science & Data Analytics at IIT Patna and serving as a Google Student Ambassador for Google Gemini AI.',
    ],
    primaryCta: { label: 'View My Work', href: '#projects' },
    secondaryCta: { label: 'Download Resume', action: 'resume' },
    image: '/assets/hero-portrait.jpg',
    imageAlt: 'Arvind Kumar portrait',
    floatingTagTitle: 'IIT Patna',
    floatingTagSubtitle: 'Patna, Bihar',
  },
  about: {
    heading: 'About Me',
    paragraphs: [
      'I am a multidisciplinary technologist who bridges the gap between functional code and aesthetic design. With a deep understanding of AI, I leverage modern tools to build systems that are not just efficient but intelligent.',
      'Currently pursuing a B.Sc (Hons.) in Computer Science and Data Analytics (Mathematics and Computing) at Indian Institute of Technology, Patna (2024–2027), I combine full-stack web engineering, machine learning, and creative front-end craft to ship real-world products and hackathon-winning solutions.',
    ],
    quote: 'Technology without design is soulless. Design without technology is powerless.',
    avatarImage: '/assets/about-avatar.jpeg',
    avatarAlt: 'Arvind Kumar at IIT Patna campus',
    stats: [
      { value: 2, suffix: '+', label: 'Years Experience', padZero: true },
      { value: 20, suffix: '+', label: 'Projects Built' },
      { value: 20, suffix: '+', label: 'Technologies Used' },
    ],
  },
  projectsSection: {
    eyebrow: 'Selected Work',
    headingPrefix: 'Notable',
    headingHighlight: 'Projects',
    subtitle:
      'AI-powered systems, full-stack web platforms, IoT prototypes, and gamified experiences built across hackathons and production.',
    githubAllUrl: 'https://github.com/arvind05kumar',
    items: [
      {
        id: 'markx',
        title: 'MarkX',
        description:
          'AI-powered automated answer sheet evaluation system. Built for the Gen AI Hackathon, it streamlines grading with high precision using Gemini Models.',
        tech: ['Gen AI', 'React', 'Gemini API', 'Hackathon'],
        category: 'AI & GenAI',
        githubUrl: 'https://github.com/arvind05kumar/MarkX',
        // TODO: Add liveUrl if deployed
        image: '/assets/markx-thumb.png',
        date: 'Dec 2025',
        featured: true,
      },
      {
        id: 'startup-bingo',
        title: 'Startup Bingo',
        description:
          'A fun, gamified way to track startup clichés and milestones. Engaging interface designed to entertain entrepreneurs and developers alike.',
        tech: ['JavaScript', 'HTML5', 'CSS3', 'Gamification'],
        category: 'Gamification',
        githubUrl: 'https://github.com/arvind05kumar/Startup-Bingo',
        // TODO: Add liveUrl if deployed
        image: '/assets/startup-bingo-thumb.png',
        date: 'Oct 2025',
        featured: true,
      },
      {
        id: 'nextgen-kishan',
        title: 'NextGen Kishan',
        description:
          'Smart agricultural solution empowering farmers with AI-driven insights. Features weather tracking, crop disease detection, and yield prediction.',
        tech: ['AgriTech', 'IoT', 'AI', 'Mobile App'],
        category: 'AI & GenAI',
        githubUrl: 'https://github.com/arvind05kumar/NextGen_Kishan',
        // TODO: Add liveUrl if deployed
        image: '/assets/nextgen-kishan-thumb.png',
        date: 'Nov 2025',
        featured: true,
      },
      {
        id: 'techbingo-xception',
        title: 'TechBingo Xception',
        description:
          'An exclusive tech-driven bingo platform for hackathons. Integrates coding challenges with classic bingo mechanics for a unique competitive experience.',
        tech: ['Event Tech', 'React', 'Firebase', 'Gamification'],
        category: 'Gamification',
        githubUrl: 'https://github.com/arvind05kumar/techbingo-xception',
        // TODO: Add liveUrl if deployed
        image: '/assets/techbingo-xception-thumb.png',
        featured: true,
      },
      {
        id: 'ai-smart-helmet',
        title: 'AI Smart Helmet',
        description:
          'An IoT-enabled safety helmet developed at IIT Patna Hackathon. Features accident detection, alcohol monitoring, emergency SOS alerts, and real-time helmet detection using TensorFlow Lite.',
        tech: ['IoT', 'Python', 'Sensors', 'IIT Patna', 'TensorFlow Lite'],
        category: 'IoT & Mobile',
        githubUrl: 'https://github.com/arvind05kumar/AI-Helmet-IITP',
        // TODO: Add liveUrl if deployed
        image: '/assets/ai-helmet-thumb.png',
        date: 'Apr–Jun 2025',
        featured: true,
      },
      {
        id: 'xception-event-portal',
        title: 'Xception Event Portal',
        description:
          "The official full-stack web portal for the college technical fest 'Xception'. Handled registrations, event scheduling, and live updates for thousands of students.",
        tech: ['Full Stack', 'React', 'Node.js', 'Event Management'],
        category: 'Full Stack',
        githubUrl: 'https://github.com/arvind05kumar/Xception',
        // TODO: Add liveUrl if deployed
        image: '/assets/xception-event-thumb.png',
        featured: true,
      },
      {
        id: 'cgc-educonnect',
        title: 'CGC EduConnect',
        description:
          'Android-based chat application enabling real-time communication between faculty and students.',
        tech: ['Android App', 'Mobile App', 'Real-time Chat'],
        category: 'IoT & Mobile',
        // TODO: Add githubUrl, liveUrl, and thumbnail image for CGC EduConnect (from resume)
        date: 'Jul 2025',
        featured: false,
      },
    ],
  },
  features: [
    {
      emoji: '💻',
      title: 'Full Stack Engineering',
      description: 'Scalable web apps with React, Next.js & Node.js',
    },
    {
      emoji: '🧠',
      title: 'Data Science & GenAI',
      description: 'Python, ML, TensorFlow Lite & Gemini API systems',
    },
    {
      emoji: '🎨',
      title: 'Creative Development',
      description: 'Three.js, Canvas animations & modern UI craft',
    },
    {
      emoji: '📡',
      title: 'IoT & Mobile Apps',
      description: 'Flutter, Android & sensor-driven smart hardware',
    },
  ],
  skillsSection: {
    heading: 'The Secret Sauce',
    subtitle: 'Languages, frameworks, AI platforms, and developer tools I build with.',
    marqueeText: 'Arvind Kumar • Creative Technologist • Full Stack & GenAI • ',
    items: [
      { name: 'React', category: 'Web & Creative', accentColor: '#61DAFB' },
      { name: 'Next.js', category: 'Web & Creative', accentColor: '#111827' },
      { name: 'TypeScript', category: 'Programming', accentColor: '#3178C6' },
      { name: 'JavaScript', category: 'Programming', accentColor: '#EAB308' },
      { name: 'Node.js', category: 'Web & Creative', accentColor: '#339933' },
      { name: 'Python', category: 'Programming', accentColor: '#3776AB' },
      { name: 'C / C++', category: 'Programming', accentColor: '#00599C' },
      { name: 'Dart & Flutter', category: 'Programming', accentColor: '#02569B' },
      { name: 'Three.js', category: 'Web & Creative', accentColor: '#111827' },
      { name: 'HTML5 & CSS3', category: 'Web & Creative', accentColor: '#E34F26' },
      { name: 'Gemini API', category: 'AI & Data', accentColor: '#4285F4' },
      { name: 'OpenAI / ChatGPT', category: 'AI & Data', accentColor: '#10A37F' },
      { name: 'TensorFlow Lite', category: 'AI & Data', accentColor: '#FF6F00' },
      { name: 'SQL & MySQL', category: 'AI & Data', accentColor: '#003B57' },
      { name: 'MongoDB', category: 'Cloud & Tools', accentColor: '#47A248' },
      { name: 'Firebase', category: 'Cloud & Tools', accentColor: '#FFCA28' },
      { name: 'Supabase', category: 'Cloud & Tools', accentColor: '#3ECF8E' },
      { name: 'Google Cloud', category: 'Cloud & Tools', accentColor: '#4285F4' },
      { name: 'AWS', category: 'Cloud & Tools', accentColor: '#FF9900' },
      { name: 'Docker', category: 'Cloud & Tools', accentColor: '#2496ED' },
      { name: 'Git', category: 'Cloud & Tools', accentColor: '#F05032' },
      { name: 'Figma & Blender', category: 'Web & Creative', accentColor: '#F24E1E' },
    ],
  },
  timeline: {
    heading: 'Experience & Education',
    subtitle: 'Academic foundation at IIT Patna, internships, leadership, and freelance work.',
    items: [
      {
        id: 'exp-gemini',
        type: 'experience',
        organization: 'Google Gemini AI',
        roleOrDegree: 'Google Student Ambassador',
        period: 'Sep. 2025 – Present',
        highlights: [
          'Representing Google Gemini as a Student Ambassador, promoting AI awareness, prompt engineering, and creative tool adoption among students.',
          'Organized workshops and created AI-driven content to foster innovation and digital creativity within the student community.',
        ],
      },
      {
        id: 'exp-acrobite',
        type: 'experience',
        organization: 'Acrobite',
        roleOrDegree: 'Full Stack Developer Intern',
        period: 'Aug. 2025 – Jan. 2026',
        highlights: [
          "Improved Acrobite's main website by enhancing UI/UX, performance, and overall responsiveness.",
          'Developed and integrated frontend & backend features using HTML, CSS, TypeScript, Python, MySQL, and Firebase.',
        ],
      },
      {
        id: 'exp-freelance',
        type: 'experience',
        organization: 'Freelance Developer',
        roleOrDegree: 'Remote Work',
        period: 'Jun. 2024 – Present',
        highlights: [
          'Providing independent services in website creation, mobile app development, and technical consulting.',
        ],
      },
      {
        id: 'exp-getstark',
        type: 'experience',
        organization: 'Get Stark',
        roleOrDegree: 'Social Media Manager',
        period: 'Jul. 2024 – Jan. 2025',
        highlights: [
          'Directed and managed all social media channels for Get Stark, encouraging participation and showcasing student innovation.',
          'Used AI tools (Gemini, ChatGPT, Canva) for content generation, post design, and creative campaigns.',
        ],
      },
      {
        id: 'edu-iitp',
        type: 'education',
        organization: 'Indian Institute of Technology, Patna',
        roleOrDegree: 'B.Sc (Hons.) in Computer Science and Data Analytics · Mathematics and Computing',
        period: '2024 – 2027',
        metric: 'CGPA: 8.71 (Current)',
        highlights: [
          'Pursuing undergraduate honors in CSDA with focus on Data Science, Full Stack Systems, and AI.',
        ],
      },
      {
        id: 'edu-12th',
        type: 'education',
        organization: 'New Hoziron School, CBSE Board',
        roleOrDegree: 'Senior Secondary (Class XII)',
        period: '2024',
        metric: '69.0%',
        highlights: [],
      },
      {
        id: 'edu-10th',
        type: 'education',
        organization: 'Birla Open Minds Bhagalpur School, CBSE Board',
        roleOrDegree: 'Secondary (Class X)',
        period: '2022',
        metric: '88%',
        highlights: [],
      },
    ],
    achievements: [
      { title: '1st Position – Hackathon (Hack N Tech)', issuer: 'IIT Patna', type: 'Award' },
      { title: '1st Position – Digital Marketing with AI Hackathon', issuer: 'IIT Ropar', type: 'Award' },
      { title: 'Finalist – GDG Solution Challenge', issuer: 'Google Developer Groups', type: 'Award' },
      { title: 'Best Poster Award – Graphics Designing', issuer: 'Parivartan2k24', type: 'Award' },
      { title: 'Google Gemini Student Ambassador Program', issuer: 'Google', type: 'Program' },
      { title: 'Gemini Certified Student (University)', issuer: 'Google for Education', type: 'Certification' },
      { title: 'AI Workshop Certification', issuer: 'IIT Delhi (TechGyan)', type: 'Certification' },
      { title: 'AWS Academy Certification – Cloud Operations', issuer: 'Amazon Web Services', type: 'Certification' },
    ],
  },
  counterWidget: {
    eyebrow: 'AVAILABILITY & TRACK RECORD',
    headingPrefix: 'Building Since',
    headingHighlight: 'June 2024',
    subtitle: 'Open for internships, creative engineering roles, and freelance projects.',
    mode: 'coding-uptime', // Will use confirmed codingStartDate once user confirms!
  },
  faq: {
    headingTop: 'Frequently Asked',
    headingHighlight: 'Questions',
    items: [
      {
        question: 'What do you do?',
        answer:
          'I am a Creative Technologist working across Full Stack Engineering (React, Next.js, Node.js), Data Science & GenAI (Python, Gemini API, TensorFlow Lite), and IoT / Mobile development (Flutter, Android).',
      },
      {
        question: 'Which technologies do you use?',
        answer:
          'My core stack includes TypeScript, JavaScript, Python, C/C++, Dart/Flutter, React, Next.js, Node.js, Three.js, Firebase, Supabase, MySQL, MongoDB, Docker, AWS, Google Cloud, and Gemini/OpenAI APIs.',
      },
      {
        question: 'Are you available for freelance or internships?',
        answer:
          'Yes — I have been working as an independent Freelance Developer since June 2024 and am open to freelance projects, collaborations, and engineering internships.',
      },
      {
        question: 'How can we work together?',
        answer:
          'You can send a message through the contact form below, email me directly at arvind2005india@gmail.com, or connect via LinkedIn and GitHub.',
      },
      {
        question: 'Where are you based?',
        answer:
          'I am currently pursuing my B.Sc (Hons.) in Computer Science & Data Analytics at Indian Institute of Technology, Patna (Patna, Bihar), and am open to remote opportunities worldwide.',
      },
    ],
  },
  contact: {
    heading: "Let's Build Together",
    subtitle: 'Got a project in mind, an internship opportunity, or want to collaborate on AI & web products?',
    badgeText: 'Open for freelance & engineering roles — let’s talk!',
    bookCallLabel: 'Book a Call',
  },
  footer: {
    blurb:
      'Creative Technologist at IIT Patna bridging full-stack engineering, GenAI systems, and thoughtful design.',
    copyright: '© 2026 Arvind Kumar. All Rights Reserved.',
    usefulLinks: [
      { label: 'About', href: '#about' },
      { label: 'Projects', href: '#projects' },
      { label: 'Experience', href: '#experience' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Resume PDF', href: '/assets/Arvind_IIT_Patna_Resume.pdf' },
    ],
  },
  socials: [
    {
      name: 'GitHub',
      url: 'https://github.com/arvind05kumar',
      handle: 'github.com/arvind05kumar',
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/arvind-kumar-a200b8330/',
      handle: 'linkedin.com/in/arvind-kumar-a200b8330',
    },
    {
      name: 'Email',
      url: 'mailto:arvind2005india@gmail.com',
      handle: 'arvind2005india@gmail.com',
    },
    // TODO: Add Instagram URL (current site had href="#") and Twitter/X URL if available
  ],
};

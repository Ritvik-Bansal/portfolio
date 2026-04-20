export type ProjectCategory = "product" | "research" | "platform" | "community";

export type Project = {
  id: string;
  title: string;
  role: string;
  years: string;
  blurb: string;
  tags: string[];
  category: ProjectCategory;
  links: { label: string; href: string }[];
  stats?: string[];
  image?: string;
  featured?: boolean;
};

export type PressLink = {
  label: string;
  href: string;
};

const baseUrl = import.meta.env.BASE_URL;

export const profile = {
  name: "Ritvik Bansal",
  location: "Bothell, WA",
  school: "Paul G. Allen School of Computer Science & Engineering",
  schoolUrl: "https://www.cs.washington.edu/",
  degree: "B.S. Computer Science, University of Washington",
  highSchool: "North Creek High School",
  hsDetail: "15 AP · 36 ACT composite",
  email: "ritvikbansal08@gmail.com",
  linkedin: "https://www.linkedin.com/in/ritvikbansal031608/",
  github: "https://github.com/Ritvik-Bansal",
  phone: "(425)-984-9360",
  tagline:
    "I build mobile apps, ML systems, and research tools people actually use, from a nonprofit travel companion to pedestrian-safety datasets cited in IEEE.",
  focus: ["Flutter / Dart", "Python ML", "React + FastAPI", "Research tooling shipped to real users"],
};

export const projects: Project[] = [
  {
    id: "pathpal",
    title: "PathPal",
    role: "Founder & CEO · full-stack mobile",
    years: "2024 - present",
    blurb:
      "Nonprofit travel companion connecting travelers who need support with volunteers. Flutter iOS/Android plus marketing web; scaled to 1,450+ users across 7+ countries with a 15-person cross-functional team.",
    tags: ["Flutter", "Nonprofit", "Firebase", "Team lead"],
    category: "product",
    featured: true,
    image: `${baseUrl}images/projects/pathpal.png`,
    stats: ["1,450+ users", "7+ countries", "24.7% iOS conversion (activity list)", "0 crash reports at peak push"],
    links: [
      { label: "pathpal.org", href: "https://pathpal.org/" },
      { label: "App repo", href: "https://github.com/Ritvik-Bansal/PathPal" },
      { label: "Web repo", href: "https://github.com/Ritvik-Bansal/PathPal-Website" },
      {
        label: "Media Article",
        href: "https://patch.com/washington/bothell-wa/no-one-should-fly-alone-nodx",
      },
    ],
  },
  {
    id: "pedanalyze",
    title: "PedAnalyze & UCSC SIP",
    role: "Funded researcher · annotator engineering",
    years: "Jun 2024 - present",
    blurb:
      "IEEE-published annotation UI for structured pedestrian-behavior datasets for AV safety. 70+ hours on the tool, 1,000+ frames annotated, 2K+ LOC shipped. Presented at IEEE IV 2025 (Cluj, Romania) as the only high school attendee among PhD researchers; $1K merit award (top ~10 of 400+ SIP interns); ~$11.2K program funding. Co-defining archetypes and visuals; mentoring five interns on dataset growth.",
    tags: ["Computer vision", "Annotation", "AV safety", "Research"],
    category: "research",
    featured: true,
    image: `${baseUrl}images/projects/pedanalyze.png`,
    stats: ["IEEE IV 2025", "ECCV 2026 submission (first-author contribution)", "Stanford & UCSC collaborators"],
    links: [
      { label: "PedAnalyze (GitHub)", href: "https://github.com/PedSim/pedanalyze-web" },
      { label: "IEEE pedestrian archetypes", href: "https://ieeexplore.ieee.org/document/11097414" },
      {
        label: "SIP 2024 (LinkedIn)",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7229533317514027010/",
      },
      {
        label: "Romania / research (LinkedIn)",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7348136342981132291/",
      },
    ],
  },
  {
    id: "oralytics",
    title: "Oralytics",
    role: "Individual research · mobile + hardware",
    years: "Nov 2024 - present",
    blurb:
      "Oral health screening: iOS app, near-UV LED capture hardware, and four YOLOv11-family detectors (plaque, calculus, gingivitis). 2,000+ images from clinics, in-person collection, and web; ~0.94 mAP on the suite. WA State Fair 1st place (Translational Medicine). Manuscript submitted for publication.",
    tags: ["YOLOv11", "iOS", "Hardware", "Healthcare"],
    category: "research",
    featured: true,
    image: `${baseUrl}images/projects/oralytics.png`,
    stats: ["2,000+ images", "~0.94 mAP", "State fair winner"],
    links: [
      { label: "oralytix.info", href: "https://oralytix.info/" },
      { label: "GitHub", href: "https://github.com/Ritvik-Bansal/oralytics" },
      {
        label: "Research Paper (Drive)",
        href: "https://drive.google.com/file/d/1DH0LLaMAPWuDGZN6UjwDcObYSq2wnfIv/view?usp=sharing",
      },
    ],
  },
  {
    id: "fitcheck",
    title: "FitCheck",
    role: "Co-founder · AI/ML + full stack",
    years: "2025 - present",
    image: `${baseUrl}images/projects/fitcheck.png`,
    blurb:
      "Virtual try-on: FastAPI, Supabase, React. First Shopify partner in motion; org repository is private.",
    tags: ["FastAPI", "Supabase", "React", "Commerce"],
    category: "product",
    links: [],
  },
  {
    id: "simplex",
    title: "SIMPLEX",
    role: "Co-founder & lead developer",
    years: "Sept 2024 - present",
    blurb:
      "Flutter conference and chapter apps for WA FBLA/TSA: maps, schedules, push notifications, and live finalist boards. 1,500+ recurring users; ~2,000 live conference attendees; licensed to WA FBLA for $4,000; scaled programming reach to 2,500+ students with an 11-person build team.",
    tags: ["Flutter", "EdTech", "Events"],
    category: "platform",
    image: `${baseUrl}images/projects/simplex.png`,
    stats: ["$4,000 license", "2,500+ students reached"],
    links: [{ label: "GitHub", href: "https://github.com/VYalla/Simplex-Chapter-X" }],
  },
  {
    id: "bwsi",
    title: "MIT BWSI Medlytics: Oral Cancer Screening",
    role: "Summer Researcher",
    years: "Jul - Aug 2025",
    image: `${baseUrl}images/projects/medlytics.png`,
    blurb:
      "Speech-based screening app: spectrograms/MFCCs + CNNs (ResNet18, ConvNeXt, EfficientNet) on 2,000+ hours of curated audio; best run 98.1% accuracy, 99.5% recall, AUROC 0.99. Mammogram transfer learning ~90% test accuracy. Demo’d for 450+ students and mentors.",
    tags: ["Audio ML", "Clinical AI", "Flutter"],
    category: "research",
    links: [
      { label: "GitHub - oral cancer app", href: "https://github.com/Ritvik-Bansal/BWSI-Final-Project-Oral-Cancer-App" },
    ],
  },
  {
    id: "periovision",
    title: "PerioVision",
    role: "Individual research",
    years: "Jan - Apr 2024",
    image: `${baseUrl}images/projects/periovision.png`,
    blurb:
      "Radiograph-free periodontitis screening from imaging - lightweight CV for mobile deployment. ~90% accuracy, 92% recall, AUROC 0.95 on 1,000+ dental images; 200+ participants for earlier data collection; $500 first place at iStartValley AI competition; IRB/HIPAA-aware pipeline.",
    tags: ["Computer vision", "Healthcare access"],
    category: "research",
    links: [
      {
        label: "Presentation (Google Drive)",
        href: "https://docs.google.com/presentation/d/1-vy-vdHlHaLcVrKUyJxOwT5igJ8JMgQx/edit?usp=sharing&ouid=106208746671063678406&rtpof=true&sd=true",
      },
    ],
  },
  {
    id: "icode",
    title: "iCode - Python instructor",
    role: "Paid instructor",
    years: "Aug 2023 - Feb 2024",
    image: `${baseUrl}images/projects/icode.jpeg`,
    blurb:
      "Taught Raspberry Pi, data science, AI/ML, and a five-day Roblox coding camp for 7 kids (grades 3–5); 20+ older students across additional cohorts.",
    tags: ["Teaching", "Python"],
    category: "community",
    links: [],
  },
  {
    id: "travel-web",
    title: "Travel company careers site",
    role: "Web developer (contract-style)",
    years: "Dec 2023 - Apr 2024",
    image: `${baseUrl}images/projects/moretravel.png`,
    blurb:
      "React, Firebase, and HTML/CSS/JS careers site to support recruitment for a local travel company.",
    tags: ["React", "Firebase"],
    category: "platform",
    links: [],
  },
];

export const highlights = [
  {
    title: "USACO Gold",
    detail: "Top 10%; 1st of 4,254 in Silver division (Feb 2024)",
  },
  {
    title: "FBLA Nationals",
    detail: "2nd - Network Design (Atlanta); 2nd - MIS (Orlando); case presentations with a three-person team",
  },
  {
    title: "WA Science & Engineering Fair",
    detail: "1st place - Translational Medicine (2024 & 2025); excellence in STEM integration",
  },
  {
    title: "Congressional App Challenge",
    detail: "2nd place - WA-01 (see press links)",
  },
  {
    title: "Science Olympiad",
    detail: "1st in Washington - Hydrogeology",
  },
  {
    title: "Volunteering & service",
    detail:
      "Gold Presidential Volunteer Service Award (2023 & 2024); YMCA events; Hope Creek food pantry; Camp Providence; 425 Tutoring; Seattle U debate mentor",
  },
];

export type LeadershipRole = {
  title: string;
  detail: string;
};

export const leadershipRoles: LeadershipRole[] = [
  {
    title: "PathPal",
    detail:
      "Founder and CEO of the nonprofit travel-companion platform. Led a 15-person team across design, development, and marketing while shipping iOS, Android, and web.",
  },
  {
    title: "FBLA - Vice President of Leadership",
    detail:
      "Founded the region’s first middle school FBLA chapter and grew the high school chapter to 400+ members. Led a committee of four through a major budget reduction ($120K to $40K). Ran two middle school hackathons (30+ teams) with high school mentors, recruited two UW professors as judges, and tutored 36 middle school Algebra 2/Trig students. Partnered with vendors for conference food and internships. Earned Gold Champion Chapter (6K+ points).",
  },
  {
    title: "National Honor Society - Sophomore and Junior Chair",
    detail:
      "Directed communications, applications, and two service events. Ran the induction ceremony for 433 students (seating, materials, day-of staffing). Co-led a blanket drive (120 kits) for Seattle Children’s Hospital. Built the NHS handbook and forms, reviewed PVSA logs and applications, and managed the club inbox.",
  },
  {
    title: "Science Olympiad - Build event leader",
    detail:
      "Grew membership and sent two teams to state in the program’s first year doing so. Personally placed first in Washington in Hydrogeology. Organized three practice build tournaments (40 participants), raised $3K across two events, and sourced 60+ materials for 45 members. Built a parent mentor program and recruited two teacher coaches. Wrote and graded practice tests and led weekly meetings for 45+ students.",
  },
  {
    title: "North Creek HS Tennis",
    detail:
      "Junior varsity and varsity (grades 9-12). Competed in singles and doubles with daily in-season practice; focused on sportsmanship and helping teammates with warmups and match strategy.",
  },
];

export const pressLinks: PressLink[] = [
  {
    label: "Patch — “No One Should Fly Alone” (PathPal)",
    href: "https://patch.com/washington/bothell-wa/no-one-should-fly-alone-nodx",
  },
  {
    label: "Northshore SD — regional science fair coverage",
    href: "https://www.nsd.org/n/~board/district-news/post/students-research-projects-land-top-spots-at-science-and-engineering-fair",
  },
  {
    label: "Northshore SD — state science & engineering fair",
    href: "https://www.nsd.org/n/~board/districtnews/post/students-research-projects-land-top-spots-at-state-science-and-engineering-fair",
  },
  {
    label: "Rep. Suzan DelBene — Congressional App Challenge (X)",
    href: "https://x.com/RepDelBene/status/1846597143731060763",
  },
];

export const navItems = [
  { id: "work", label: "Work" },
  { id: "research", label: "Research" },
  { id: "press", label: "Press" },
  { id: "recognition", label: "Recognition" },
  { id: "contact", label: "Contact" },
];

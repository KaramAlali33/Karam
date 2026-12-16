import servijoLogo from '../assets/ServiJo/logoServi.png';
import servijo1 from '../assets/ServiJo/1.png';
import servijo2 from '../assets/ServiJo/2.png';
import servijo3 from '../assets/ServiJo/3.png';
import servijo4 from '../assets/ServiJo/4.png';
import servijo5 from '../assets/ServiJo/5.png';
import servijo6 from '../assets/ServiJo/6.png';
import servijo7 from '../assets/ServiJo/7.png';

import dawamLogo from '../assets/Dawam/Dawanlogo2.png';
import dawam1 from '../assets/Dawam/1.png';
import dawam2 from '../assets/Dawam/2.png';

import madarikLogo from '../assets/Madarik/Logo2.png';
import madarik1 from '../assets/Madarik/image.png';
import madarik2 from '../assets/Madarik/image copy.png';

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const profile = {
  brand: 'Karam',
  logo: 'logo.png',
  name: 'Karam Alali',
  fullName: 'Karam Wasfi Alali',
  title: 'Software Engineer | Full Stack Developer',
  location: 'Amman, Jordan',
  phone: '+962 797855945',
  phoneHref: 'tel:+962797855945',
  email: 'ikaramwasfi22@gmail.com',
  emailHref: 'mailto:ikaramwasfi22@gmail.com',
  github: 'https://github.com/KaramAlali33',
  linkedin: 'https://www.linkedin.com/in/karam-alali-70b66623b/',
  photo: 'Karam3.jpg',
  heroSummary:
    'Designing and building scalable web platforms, clean backend APIs, cross-platform mobile apps, and data-driven software.',
  aboutParagraphs: [
    "I'm a Software Engineer with a background in Computer Information Systems, focused on building full-stack web applications, RESTful APIs, and cross-platform mobile apps.",
    'I work mainly with ASP.NET Core, Angular, React, Flutter, and SQL/Oracle databases, alongside experience in Oracle Fusion Cloud and machine learning in Python.',
  ],
};

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    items: ['C#', 'C / C++', 'Java', 'Python', 'Dart', 'SQL', 'PL/SQL', 'JavaScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    items: ['Angular', 'React', 'HTML5', 'CSS3', 'Tailwind CSS', 'RTL / LTR UI'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    items: ['ASP.NET Core', 'RESTful APIs', 'Clean Architecture', 'Entity Framework Core', 'JWT Auth', 'PHP', 'LINQ'],
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    items: ['Flutter', 'React Native', 'Hive', 'State Management', 'Cross-Platform UI'],
  },
  {
    id: 'databases',
    title: 'Databases',
    items: ['SQL Server (SSMS)', 'Oracle Database', 'SQLite', 'Cloud Firestore', 'MongoDB'],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    items: [
      'Git & GitHub',
      'Oracle Fusion Cloud',
      'Scikit-learn & LightGBM',
      'Neural Networks / NLP',
      'Pandas & NumPy',
      'Power BI & Tableau',
      'Agile & Scrum',
    ],
  },
];

export const experiences = [
  {
    role: 'Full-Stack Development Trainee',
    company: 'Galaxy Organization',
    location: 'Remote',
    period: 'Sep 2026 – Dec 2026',
    type: 'Training',
    responsibilities: [
      'Developing full-stack applications using ASP.NET Core (.NET), focusing on backend development, RESTful APIs, and database integration.',
      'Applying software engineering best practices including Clean Architecture, debugging, and testing.',
      'Practicing Agile methodologies and Scrum framework with emphasis on sprint planning and team collaboration.',
      'Expanding cross-platform mobile development capabilities with React Native.',
    ],
    tags: ['ASP.NET Core', 'RESTful APIs', 'Clean Architecture', 'React Native', 'Agile / Scrum'],
  },
  {
    role: 'Oracle Fusion Intern',
    company: 'Software Consultancy',
    location: 'Remote',
    period: 'Jul 2026 – Sep 2026',
    type: 'Internship',
    responsibilities: [
      'Supported configuration and testing of Oracle Fusion Cloud modules in an online consulting environment.',
      'Assisted in gathering business requirements and mapping them to Oracle Fusion functionality.',
      'Prepared functional documentation and supported User Acceptance Testing (UAT) and client walkthroughs.',
    ],
    tags: ['Oracle Fusion Cloud', 'Requirements Mapping', 'UAT', 'Functional Docs'],
  },
];

export const projects = [
  {
    id: 'servijo',
    name: 'ServiJo',
    subtitle: 'Mobile Marketplace App · Graduation Project',
    category: 'Mobile & AI',
    featured: true,
    showcaseType: 'mobile',
    description:
      'Cross-platform service marketplace built with Flutter and Cloud Firestore, connecting customers with nearby providers via GPS matching, real-time chat, light/dark themes, and the Google Generative AI assistant "Nashmi".',
    highlights: [
      'Responsive Flutter UI with Light/Dark themes',
      'Cloud Firestore real-time service listings & booking management',
      'Google Generative AI ("Nashmi") & GPS-based provider matching',
    ],
    tech: ['Flutter', 'Dart', 'Cloud Firestore', 'Google AI', 'GPS'],
    logo: servijoLogo,
    images: [servijo1, servijo2, servijo3, servijo4, servijo5, servijo6, servijo7],
    github: 'https://github.com/KaramAlali33',
    liveUrl: null,
  },
  {
    id: 'dawam',
    name: 'Dawam',
    subtitle: 'Bilingual HR Management System',
    category: 'Full-Stack ERP',
    featured: true,
    showcaseType: 'web',
    description:
      'Enterprise-grade bilingual (AR/EN) HRMS built with Angular and an ASP.NET Core Clean Architecture Web API. Features RTL/LTR layouts, role-based dashboards, attendance logging, leave approvals, and automated payroll.',
    highlights: [
      'Bilingual Angular UI with RTL/LTR support & role-based dashboards',
      'ASP.NET Core Web API with Clean Architecture, JWT Auth & EF Core',
      'Employee directory, attendance, leave workflows & payroll modules',
    ],
    tech: ['Angular', 'ASP.NET Core', 'Clean Architecture', 'EF Core', 'JWT', 'SQLite'],
    logo: dawamLogo,
    images: [dawam1, dawam2],
    github: 'https://github.com/KaramAlali33',
    liveUrl: null,
  },
  {
    id: 'madarik',
    name: 'Madarik',
    subtitle: 'Library Management System',
    category: 'Backend & Database',
    featured: true,
    showcaseType: 'web',
    description:
      'Arabic library management platform powered by a layered ASP.NET Core Web API and Oracle Database—supporting full book discovery, filtering, borrowing workflows, publisher/category administration, and user management.',
    highlights: [
      'Book, publisher, category, borrowing & user management modules',
      'Layered ASP.NET Core Web API with RESTful services',
      'Relational schema, constraints & SQL/PL-SQL on Oracle Database',
    ],
    tech: ['ASP.NET Core', 'C#', 'Oracle Database', 'PL/SQL', 'REST API'],
    logo: madarikLogo,
    images: [madarik1, madarik2],
    github: 'https://github.com/KaramAlali33',
    liveUrl: null,
  },
  {
    id: 'computerparts',
    name: 'ComputerPartsAPP',
    subtitle: 'E-Commerce Mobile App',
    category: 'Mobile',
    featured: false,
    description:
      'Responsive Flutter e-commerce mobile application featuring catalog search, category filtering, shopping cart, profile customization, and Hive local persistence for offline checkout history.',
    tech: ['Flutter', 'Dart', 'Hive'],
    image: 'computerparts1.png',
    github: 'https://github.com/KaramAlali33/ComputerPartsAPP',
    liveUrl: null,
  },
  {
    id: 'salati',
    name: 'Salati',
    subtitle: 'Grocery & Food Shopping App',
    category: 'Mobile',
    featured: false,
    description:
      'Clean grocery and food shopping mobile app built in Flutter with intuitive category browsing, interactive product carousels, and dynamic cart management.',
    tech: ['Flutter', 'Dart'],
    image: 'salati1.jpg',
    github: 'https://github.com/KaramAlali33/Salati',
    liveUrl: null,
  },
  {
    id: 'churn',
    name: 'Customer Churn Prediction',
    subtitle: 'Machine Learning Pipeline',
    category: 'AI & ML',
    featured: false,
    description:
      'End-to-end machine learning workflow leveraging LightGBM, preprocessing, feature engineering, class resampling, and hyperparameter tuning to generate customer retention insights.',
    tech: ['Python', 'LightGBM', 'Scikit-learn', 'Pandas'],
    image: 'churn1.jpg',
    github: 'https://github.com/KaramAlali33/Customer_Churn_Prediction/blob/main/Customer_Churn_Prediction.ipynb',
    liveUrl: null,
  },
  {
    id: 'bmitracker',
    name: 'BMI Tracker & Profile Manager',
    subtitle: 'Desktop Health Application',
    category: 'Desktop',
    featured: false,
    description:
      'C# .NET WinForms desktop application for personal health profile management with strict input validation, BMI computation, and LINQ-powered sorting and filtering.',
    tech: ['C#', '.NET WinForms', 'LINQ'],
    image: 'bmi1.jpg',
    github: 'https://github.com/KaramAlali33/MI-Tracker-Profile-Manager-',
    liveUrl: null,
  },
];

export const education = {
  university: 'Jordan University of Science and Technology (JUST)',
  location: 'Irbid, Jordan',
  degree: 'Bachelor of Science in Computer Information Systems',
  period: '2022 – 2026',
  gpa: '4.02 — Distinguished',
  rank: '2nd in graduating class',
  logo: 'JUST-Logo-01.png',
  coursework: [
    'Object-Oriented Programming',
    'Data Structures',
    'Theory of Algorithms',
    'Database Management Systems',
    'Oracle ERP Systems',
    'Operating Systems',
    'Competitive Programming',
    'Software Engineering',
  ],
};

export const certifications = [
  {
    title: 'Mastering ASP.NET Core: Concepts to Production-Ready APIs',
    issuer: 'Backend Engineering',
    year: '2026',
  },
  {
    title: 'Complete Flutter Guide: Build Android, iOS and Web Apps',
    issuer: 'Udemy',
    year: '2025',
  },
  {
    title: 'Deep Learning in Python',
    issuer: 'DataCamp',
    year: '2025',
  },
  {
    title: 'Machine Learning Fundamentals in Python',
    issuer: 'DataCamp',
    year: '2024',
  },
];

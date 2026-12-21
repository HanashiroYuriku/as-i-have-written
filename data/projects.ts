export interface Project {
  id: string;
  // dipake di URL /desk/projects/<slug>. jangan diganti kalo linknya udah disebar
  slug: string;
  folderName: string;
  title: string;
  date: string;
  description: string;
  tech: string[];
  github: string;
  images: string[];
  liveUrl?: string;
  status?: 'Ongoing' | 'Finished' | 'Maintained' | 'On Hold';
  license?: string;
  features?: string[];
}

export const projects: Project[] = [
  {
    id: 'proj-14',
    slug: 'nicole',
    folderName: 'Personal Project',
    title: 'Nicole [Laravel cPanel Template]',
    date: 'December 2026',
    description: 'A Laravel and Inertia.js (React, TypeScript) starter template that deploys to plain cPanel shared hosting with only PHP and MySQL: no Node.js, Redis or WebSocket on the server. It adapts the Sandrone UI and ships a kiosk ordering example with a cashier queue, thermal receipts and a stock ledger.',
    tech: ['Laravel', 'PHP', 'Inertia.js', 'React', 'TypeScript', 'MySQL', 'Tailwind CSS'],
    github: 'https://github.com/HanashiroYuriku/Nicole',
    images: [],
    status: 'Maintained',
    license: 'MIT License',
    features: [
      'Username Login & RBAC',
      'Activity Log',
      'Server-side Data Tables',
      'Excel & PDF Export',
      'Kiosk Ordering & Cashier Queue',
      'Stock Ledger',
      'Thermal Receipt Printing',
      'Polling instead of WebSocket',
      'One-ZIP cPanel Release',
      'Feature Tests'
    ]
  },
  {
    id: 'proj-13',
    slug: 'aino',
    folderName: 'Personal Project',
    title: 'Aino [MVC .NET Template]',
    date: 'September 2026',
    description: 'An architectural starter template for ASP.NET Core MVC applications, incorporating modular design patterns for monolithic web systems.',
    tech: ['.NET', 'C#', 'ASP.NET Core MVC'],
    github: 'https://github.com/HanashiroYuriku/Aino',
    images: [],
    status: 'On Hold',
    features: ['MVC Architecture', 'Modular Structure']
  },
  {
    id: 'proj-12',
    slug: 'pulonia',
    folderName: 'Personal Project',
    title: 'Pulonia [BE Network Pinger]',
    date: 'August 2026',
    description: 'A background telemetry service designed to monitor store network health and ping latency across distributed branches.',
    tech: ['.NET', 'C#', 'Worker Service'],
    github: 'https://github.com/HanashiroYuriku/Pulonia',
    images: [],
    status: 'On Hold',
    features: ['Automated Telemetry', 'Network Ping Worker', 'Clean Architecture']
  },
  {
    id: 'proj-11',
    slug: 'sandrone',
    folderName: 'Personal Project',
    title: 'Sandrone [FE Next.js Template]',
    date: 'August 2026',
    description: 'A modern Next.js frontend template built with TypeScript and Tailwind CSS, tailored for data monitoring dashboards and telemetry visualization.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Shadcn UI'],
    github: 'https://github.com/HanashiroYuriku/sandrone',
    images: [],
    status: 'On Hold',
    features: ['Dashboard Layout', 'Responsive Design', 'Component-Driven UI']
  },
  {
    id: 'proj-10',
    slug: 'columbina',
    folderName: 'Personal Project',
    title: 'Columbina [BE .NET Template]',
    date: 'July 2026',
    description: 'A .NET (C#) Backend API template designed with Clean Architecture, CQRS (Command Query Responsibility Segregation), and Vertical Slice Architecture. This project focuses on scalability, security, and seamless team collaboration. Unit tests are included, while Docker support is not implemented yet.',
    tech: ['.NET', 'C#', 'Cortex.Mediator', 'Pomelo'],
    github: 'https://github.com/HanashiroYuriku/Columbina',
    images: [],
    status: 'Maintained',
    license: 'MIT License',
    features: [
      'Custom Validator', 
      'Global Error Handler', 
      'JWT Authentication', 
      'RBAC', 
      'CQRS',
      'Transaction Manager', 
      'Pagination',
      'Swagger', 
      'Structured Logging', 
      'Standardized API Response Wrap & RFC', 
      'Bcrypt Hashing',
      'Unit Testing with Mocking'
    ]
  },
  {
    id: 'proj-9',
    slug: 'robin',
    folderName: 'Personal Project',
    title: 'Robin [Lyrics Player TUI]',
    date: 'May 2026',
    description: 'A sophisticated Terminal User Interface (TUI) application that renders song lyrics with a synchronized typewriter effect. Built with a strict separation of concerns to ensure clean code and robust terminal state management.',
    tech: ['Golang', 'Bubble Tea', 'Lipgloss'],
    github: 'https://github.com/HanashiroYuriku/robin',
    images: [],
    status: 'Finished',
    license: 'MIT License',
    features: [
      'Model-View-Update (MVU)',
      'Repository Pattern',
      'Synchronized Rendering Engine',
      'Data-Driven Configuration',
      'Separation of Concerns'
    ]
  },
  {
    id: 'proj-8',
    slug: 'furina',
    folderName: 'Personal Project',
    title: 'Furina [RESTful API]',
    date: 'April 2026',
    description: 'Built on top of the Ayaka Clean Architecture template. A scalable RESTful API service designed to calculate Genshin Impact character ascensions, track weapon upgrades, and manage daily farming schedules efficiently.',
    tech: ['Golang', 'PostgreSQL', 'Fiber'],
    github: 'https://github.com/HanashiroYuriku/furina',
    images: [],
    status: 'Ongoing',
    features: ['RESTful Design', 
      'Time-based Schedule Tracker', 
      'Resource Calculation Engine', 
      'Inventory Management',
      'Automated Farming Roadmap'
    ]
  },
  {
    id: 'proj-7',
    slug: 'ayaka',
    folderName: 'Personal Project',
    title: 'Ayaka [BE GO Template]',
    date: 'April 2026',
    description: 'A Golang (Go) Backend API template designed with Clean Architecture. This project focuses on scalability, security, and seamless team collaboration.',
    tech: ['Golang', 'PostgreSQL', 'Testify', 'JWT', 'Fiber', 'SMTP'],
    github: 'https://github.com/HanashiroYuriku/ayaka',
    images: [],
    status: 'Maintained',
    license: "MIT License",
    features: ['Hexagonal Architecture', 
      'GORM', 'Custom Validator', 
      'SMTP Integration', 
      'Global Error Handler', 
      'JWT Authentication', 
      'RBAC', 
      'Transaction Manager', 
      'Swagger', 
      'Structured Logging', 
      'Standardized API Response', 
      'Bcrypt Hashing',
      'Unit Testing with Mocking',
      'Docker'
    ]
  },
  {
    id: 'proj-6',
    slug: 'data-analyst-training',
    folderName: 'Training Project',
    title: 'Data Analyst Training',
    date: 'March 2026',
    description: 'A dashboard that visualizes about Sales Product, Netflix Movies, Electric Vehicle, and Bike Sales. This project is part of the Data Analyst Certification from Udemy.',
    tech: ['Excel', 'MySQL', 'Power BI', 'Tableau'],
    github: '',
    images: ['/projects/data-analyst-1/image-1.jpg', '/projects/data-analyst-1/image-2.jpg', '/projects/data-analyst-1/image-3.jpg', '/projects/data-analyst-1/image-4.jpg', '/projects/data-analyst-1/image-5.png', '/projects/data-analyst-1/image-6.png'],
  },
  {
    id: 'proj-5',
    slug: 'erp-on-web',
    folderName: 'Intern',
    title: 'ERP on Web',
    date: 'January 2025',
    description: 'Developed a web-based ERP with an inventory material management module.',
    tech: ['Golang', 'MariaDB', 'Redis'],
    github: '',
    images: [],
  },
  {
    id: 'proj-4',
    slug: 'manggung-website',
    folderName: 'Profile Website',
    title: 'Profile Website of Manggung Hamlet',
    date: 'July 2024',
    description: 'A website to show the beauty of Manggung Hamlet.',
    tech: ['React'],
    github: '',
    images: ['/projects/manggung-website/manggung-gk-thumbnail.jpg', '/projects/manggung-website/manggung-gk-thumbnail-2.png'],
    liveUrl: 'https://manggunggunungkidul.vercel.app/'
  },
  {
    id: 'proj-3',
    slug: 'bread-store',
    folderName: 'Academic Project',
    title: 'Bread Store [Mobile & Web]',
    date: 'June 2024',
    description: 'As a backend role, I developed a Restful API for a bread store application with features like inventory management, sales tracking, and customer management.',
    tech: ['PHP', 'Laravel', 'MySQL', 'Flutter'],
    github: '',
    images: []
  },
  {
    id: 'proj-2',
    slug: 'laundry-app',
    folderName: 'Academic Project',
    title: 'Laundry Application [Web]',
    date: 'December 2023',
    description: 'Developing a laundry website that facilitates users in ordering laundry pick-up and making washing machine rental reservations.',
    tech: ['PHP', 'Laravel', 'MySQL'],
    github: '',
    images: []
  },
  {
    id: 'proj-1',
    slug: 'restaurant-app',
    folderName: 'Academic Project',
    title: 'Restaurant Application [Mobile]',
    date: 'December 2023',
    description: 'Develop a restaurant mobile application that facilitates users to order food.',
    tech: ['PHP', 'Laravel', 'MySQL', 'Flutter'],
    github: '',
    images: []
  }
];
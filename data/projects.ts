import shared from './projects.json';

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
  status?: 'Ongoing' | 'Finished' | 'Maintained' | 'On hold';
  license?: string;
  features?: string[];
}

// project pribadi: isinya dari projects.json, salinan dari repo profil GitHub
// (HanashiroYuriku/HanashiroYuriku), sama persis sama README dan yuriku.seleniasync.com.
// jangan diedit di sini, ubah di repo profil. salinannya diperbarui .github/workflows/sync-projects.yml
const personal: Project[] = shared
  .map((p) => ({
    id: p.id,
    slug: p.id,
    folderName: 'Personal Project',
    title: `${p.name} [${p.subtitle}]`,
    date: p.date,
    description: p.description,
    tech: p.stack,
    github: p.url ?? '',
    images: [],
    status: p.status as Project['status'],
    license: p.license,
    features: p.features,
  }))
  // terbaru duluan. kalo bulannya sama, urutannya ikut projects.json
  .sort((a, b) => Date.parse(`1 ${b.date}`) - Date.parse(`1 ${a.date}`));

// project akademik, KKN, magang, dan training: cuma ada di porto ini, jadi ditulis di sini
const others: Project[] = [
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
    tech: ['Go', 'MariaDB', 'Redis'],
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

export const projects: Project[] = [...personal, ...others];

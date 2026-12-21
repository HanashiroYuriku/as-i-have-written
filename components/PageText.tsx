import Link from 'next/link';
import { afterword, dedication } from '@/data/book';
import { mainStars, minorStars } from '@/data/constellation';
import { socials } from '@/data/contacts';
import { experiences } from '@/data/experiences';
import { profile } from '@/data/profile';
import { projects, type Project } from '@/data/projects';
import { resumeTimeline } from '@/data/resume';
import { DESK_APPS, nameOf, pathOf, type AppId, type AppRoute, type BookSection } from '@/lib/routes';

// versi teks polos tiap halaman, dirender di server buat mesin pencari + pengunjung tanpa JS (15c-1).
// isinya harus sama kayak yang tampil di app-nya, jadi semuanya diambil dari data/*.
// prefetch dimatiin: link-nya cuma keklik pas JS mati, jadi gak ada gunanya dimuat duluan

const LINK = 'underline underline-offset-2 text-[#8fa6ff]';
const H2 = 'mt-6 mb-1 text-lg font-semibold';

// email + nomor telepon sengaja gak ditulis di HTML biar gak gampang diambil bot spam
const PUBLIC_LINKS = socials.filter((s) => s.label === 'GitHub' || s.label === 'LinkedIn');

function Bio() {
  return (
    <>
      <p>{profile.bio}</p>
      <h2 className={H2}>Tech stack</h2>
      <p>{profile.techStack.map((t) => t.name).join(', ')}</p>
    </>
  );
}

function Experience() {
  return experiences.map((e) => (
    <section key={e.id}>
      <h2 className={H2}>{e.title}</h2>
      <p>{e.role}, {e.period}</p>
      <ul className="list-disc pl-5">
        {e.description.map((d) => <li key={d}>{d}</li>)}
      </ul>
    </section>
  ));
}

function ProjectList() {
  return projects.map((p) => (
    <section key={p.id}>
      <h2 className={H2}>
        <Link prefetch={false} className={LINK} href={pathOf({ screen: 'os', app: 'projects', project: p.slug })}>{p.title}</Link>
      </h2>
      <p>{p.description}</p>
    </section>
  ));
}

function ProjectDetail({ project }: { project: Project }) {
  return (
    <>
      <p>{[project.folderName, project.date, project.status, project.license].filter(Boolean).join(' · ')}</p>
      <p className="mt-2">{project.description}</p>
      <h2 className={H2}>Tech stack</h2>
      <p>{project.tech.join(', ')}</p>
      {project.features && (
        <>
          <h2 className={H2}>Features</h2>
          <ul className="list-disc pl-5">
            {project.features.map((f) => <li key={f}>{f}</li>)}
          </ul>
        </>
      )}
      {[project.github, project.liveUrl].filter((url) => url?.startsWith('http')).map((url) => (
        <p key={url} className="mt-2"><a className={LINK} href={url}>{url}</a></p>
      ))}
    </>
  );
}

function Skills() {
  return (
    <ul className="list-disc pl-5">
      {[...mainStars, ...minorStars].map((t) => (
        <li key={t.name}>{t.name}: {projects.filter((p) => t.projectIds.includes(p.id)).map((p) => p.title).join(', ')}</li>
      ))}
    </ul>
  );
}

function Timeline() {
  return (
    <>
      <ul className="list-disc pl-5">
        {resumeTimeline.map((item) => <li key={item.date + item.content}>{item.date}: {item.content}</li>)}
      </ul>
      <p className="mt-2"><a className={LINK} href="/cv/CV - EN.pdf">Download CV (PDF)</a></p>
    </>
  );
}

function PublicLinks() {
  return (
    <ul className="list-disc pl-5">
      {PUBLIC_LINKS.map((s) => <li key={s.link}><a className={LINK} href={s.link}>{s.label}</a></li>)}
    </ul>
  );
}

const APP_TEXT: Record<AppId, () => React.ReactNode> = {
  profile: Bio,
  experience: Experience,
  projects: ProjectList,
  constellation: Skills,
  resume: Timeline,
  contact: PublicLinks,
  wallpaper: () => null,
};

const SECTION_TEXT: Record<BookSection, () => React.ReactNode> = {
  dedication: () => <p>{dedication.lead} {dedication.line}</p>,
  prologue: Bio,
  chapters: Experience,
  epilogue: Timeline,
  afterword: () => afterword.paragraphs.map((p) => <p key={p}>{p}</p>),
};

function Content({ route }: { route: AppRoute }) {
  if (route.screen === 'book') {
    const Text = SECTION_TEXT[route.section];
    return <Text />;
  }
  if (route.screen === 'hub' || !route.app) return <Bio />;
  const project = projects.find((p) => p.slug === route.project);
  if (project) return <ProjectDetail project={project} />;
  const Text = APP_TEXT[route.app];
  return <Text />;
}

export default function PageText({ route }: { route: AppRoute }) {
  return (
    <article className="mx-auto max-w-2xl px-5 py-10 leading-relaxed">
      <h1 className="mb-3 text-2xl font-bold">{route.screen === 'hub' ? profile.name : nameOf(route)}</h1>
      <Content route={route} />

      <nav aria-label="All pages" className="mt-8 border-t border-white/20 pt-4">
        <ul className="flex flex-wrap gap-x-4 gap-y-1">
          <li><Link prefetch={false} className={LINK} href="/">{profile.name}</Link></li>
          {DESK_APPS.filter((app) => app !== 'wallpaper').map((app) => (
            <li key={app}><Link prefetch={false} className={LINK} href={pathOf({ screen: 'os', app })}>{nameOf({ screen: 'os', app })}</Link></li>
          ))}
        </ul>
      </nav>
    </article>
  );
}

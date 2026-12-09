import { projects } from './projects';
import { techIcons } from './techIcons';

// peta skill (Constellation.exe) diturunin otomatis dari kolom `tech` di projects.ts,
// jadi gak ada data yang perlu dirawat dobel. nambah project = petanya ikut berubah.

export type TechStar = {
  name: string;
  // id project yang pake tech ini, urutannya ikut projects.ts (yang terbaru duluan)
  projectIds: string[];
  // path logo (viewBox 24x24). kosong = gak ada logonya, node digambar pake monogram
  icon?: string;
};

// tech yang dipake minimal segini project jadi bintang utama di cincin luar
const MIN_USES = 2;
// cincin luar muat segini node (ikut referensi). kalo lebih, sisanya turun jadi bintang kecil
const MAX_STARS = 12;

const byTech = new Map<string, string[]>();
for (const project of projects) {
  for (const tech of project.tech) {
    byTech.set(tech, [...(byTech.get(tech) ?? []), project.id]);
  }
}

// seberapa baru tech-nya terakhir dipake: posisi project pertamanya di projects.ts
// (projects.ts urut terbaru duluan, jadi makin kecil = makin baru)
const projectOrder = new Map(projects.map((p, i) => [p.id, i]));
const lastUsed = (t: TechStar) => projectOrder.get(t.projectIds[0]) ?? Infinity;

// paling sering dipake duluan. kalo sama banyak, yang paling baru dipake menang
// (biar skill yang masih aktif tetep jadi node, yang udah lama gak dipake yang turun jadi bintang kecil).
// kalo masih seri juga (dipake di project yang sama), baru urut abjad biar posisinya tetep
const all: TechStar[] = [...byTech.entries()]
  .map(([name, projectIds]) => ({ name, projectIds, icon: techIcons[name] }))
  .sort((a, b) => b.projectIds.length - a.projectIds.length || lastUsed(a) - lastUsed(b) || a.name.localeCompare(b.name));

const major = all.filter((t) => t.projectIds.length >= MIN_USES);

export const mainStars = major.slice(0, MAX_STARS);
export const minorStars = [...major.slice(MAX_STARS), ...all.filter((t) => t.projectIds.length < MIN_USES)];

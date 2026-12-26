import Link from "next/link";
import { Act } from "@/components/act";
import { DotField } from "@/components/dot-field";
import { Navigation } from "@/components/navigation";
import { PillLink } from "@/components/pill-link";
import { RowList } from "@/components/row-list";
import { Closing } from "@/components/closing";
import { TechBelt } from "@/components/tech-belt";
import { works } from "@/lib/data";
import type { ShapeId } from "@/lib/dot-shapes";
import { formatPeriod } from "@/lib/format-period";
import { getExperiences, getPapers, getProfile, getProjects } from "@/lib/get-data";

// 先頭が名前、2つ目以降が works の並びに対応する
const SHAPES: ShapeId[] = ["name", "bottle", "digits", "equation"];
const COLORS = ["#ff5a2a", "#ffd21f", "#5cc8ff", "#ff9ec4"];

const titleClass = "text-[clamp(2rem,5.4vw,3.75rem)] leading-tight font-black";
const sectionClass = "relative z-10 bg-paper px-5 sm:px-[4vw]";

export default async function Home() {
  const [profile, papers, experiences, projects] = await Promise.all([
    getProfile(),
    getPapers(),
    getExperiences(),
    getProjects(),
  ]);
  const shown = new Set(works.map((work) => work.link.href));
  const otherProjects = projects.filter((p) => !p.githubUrl || !shown.has(p.githubUrl));
  const tech = profile.skills
    .filter((skill) => skill.category !== "研究分野")
    .flatMap((skill) => skill.items);

  return (
    <>
      <DotField shapes={SHAPES} colors={COLORS} mode="scroll" />
      <Navigation />
      <main>
        <Act first>
          <h1 className={titleClass}>{profile.name.replace(" ", "")}</h1>
          <p className="mt-3">{profile.bio}</p>
        </Act>
        {works.map((work) => (
          <Act key={work.title}>
            <h2 className={titleClass}>{work.title}</h2>
            <p className="mt-3">{work.description}</p>
            <PillLink href={work.link.href} className="mt-4">
              {work.link.label}
            </PillLink>
          </Act>
        ))}

        <TechBelt items={tech} />

        <section id="papers" className={`${sectionClass} pt-[clamp(4.5rem,8vw,7rem)]`}>
          <h2 className={`${titleClass} mb-6`}>論文</h2>
          <RowList
            rows={[...papers]
              .sort((a, b) => b.year - a.year)
              .map((paper) => ({
                id: paper.id,
                title: paper.title,
                lines: [paper.venue],
                href: paper.pdfUrl,
              }))}
          />
        </section>

        {otherProjects.length > 0 && (
          <section className={`${sectionClass} pt-[clamp(4.5rem,8vw,7rem)]`}>
            <h2 className={`${titleClass} mb-6`}>ほかの開発</h2>
            <RowList
              rows={otherProjects.map((project) => ({
                id: project.id,
                title: project.title,
                lines: [project.description],
                href: project.githubUrl,
              }))}
            />
          </section>
        )}

        <section id="experience" className={`${sectionClass} py-[clamp(4.5rem,8vw,7rem)]`}>
          <h2 className={`${titleClass} mb-6`}>経歴</h2>
          <RowList
            rows={experiences.map((exp) => ({
              id: exp.id,
              title: exp.company,
              lines: [exp.role, formatPeriod(exp.period)],
            }))}
          />
          <p className="mt-4 text-sm">2026年3月まではインターンとアルバイト、4月からは新卒入社後の仕事です。</p>
        </section>
      </main>
      <Closing id="contact" title="くり返しの手作業を減らす相談を受けています" profile={profile}>
        <p className="mt-4 max-w-[32em]">話を伺うところから、試作、現場への導入まで担当します。</p>
        <PillLink asChild className="mt-5 bg-poster-yellow text-ink">
          <Link href="/consulting">業務改善の相談を見る</Link>
        </PillLink>
      </Closing>
    </>
  );
}

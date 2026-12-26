import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Navigation } from "@/components/navigation";
import { SectionWrapper } from "@/components/section-wrapper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  credentials,
  draftCredentials,
  inquiryMailto,
  processSteps,
  showDrafts,
  workExamples,
} from "@/lib/consulting";
import { getProfile } from "@/lib/get-data";

const title = "業務改善の相談 | 佐藤裕太";
const description =
  "リストの確認や週報の集計など、くり返しの手作業をAIで減らす仕組みを作ります。お話を伺うところから、試作、現場への導入まで一人で担当します。";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "ja_JP", type: "website" },
};

const sectionClass = "max-w-5xl py-14 sm:py-20";
const headingClass = "text-2xl font-bold text-foreground sm:text-3xl";
const linkClass = "text-sm text-primary underline-offset-4 hover:underline";

export default async function ConsultingPage() {
  const profile = await getProfile();
  const mailto = inquiryMailto(profile.email);

  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <section className="relative overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{ background: "var(--gradient-hero)" }}
          />
          <div className="relative mx-auto max-w-5xl px-4 pt-32 pb-16 sm:px-6 sm:pt-40 sm:pb-24 lg:px-8">
            <h1 className="text-3xl leading-snug font-bold text-foreground sm:text-5xl sm:leading-tight">
              <span className="inline-block">くり返しの手作業を、</span>
              <span className="inline-block">AIで減らす</span>
              <span className="inline-block">仕組みを作ります</span>
            </h1>
            <p className="mt-6 max-w-2xl leading-loose text-foreground/80">
              リストの確認、週報の集計、商談後の記録。現場の作業を教えていただきながら小さく作り、本当に楽になるかを確かめます。MLエンジニアの佐藤裕太が、お話を伺うところから導入まで一人で担当します。
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button asChild size="lg">
                <a href={mailto}>メールで相談する</a>
              </Button>
              <a href="#process" className={linkClass}>
                進め方を見る
              </a>
            </div>
          </div>
        </section>

        <SectionWrapper id="examples" className={sectionClass}>
          <h2 className={headingClass}>たとえば、こんな作業</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            AIに任せきりにはせず、判断は人に残します。以下は相談内容の例で、導入実績ではありません。
          </p>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {workExamples.map((example) => (
              <div
                key={example.task}
                className="grid gap-4 py-6 md:grid-cols-[13rem_1fr_1fr] md:gap-8"
              >
                <h3 className="font-semibold text-foreground">{example.task}</h3>
                <div>
                  <p className="text-sm font-medium text-primary">AIがすること</p>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/80">
                    {example.ai}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-accent-green">人がすること</p>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/80">
                    {example.human}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </SectionWrapper>

        <SectionWrapper id="process" className={sectionClass}>
          <h2 className={headingClass}>進め方</h2>
          <ol className="mt-8 space-y-10">
            {processSteps.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-x-4">
                <span
                  aria-hidden="true"
                  className="text-3xl leading-none font-bold text-primary tabular-nums"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-loose text-foreground/80">
                    {step.description}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    この段階で得られるもの：{step.outcome}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-10 max-w-2xl rounded-lg bg-secondary p-5 text-sm leading-loose text-secondary-foreground">
            お預かりするデータの範囲、外部のAIサービスに送ってよい情報、終了後の削除方法は、作業を始める前に取り決めます。
          </p>
        </SectionWrapper>

        <SectionWrapper id="background" className={sectionClass}>
          <h2 className={headingClass}>これまでの実績</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            開発と研究の実績です。個人でお受けした業務改善の事例は、これから掲載していきます。
          </p>
          <div className="mt-8 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {credentials.map((credential) => (
              <div key={credential.title} className="flex flex-col">
                <h3 className="font-semibold text-foreground">{credential.title}</h3>
                <p className="mt-2 mb-3 text-sm leading-loose text-foreground/80">
                  {credential.description}
                </p>
                {credential.link && (
                  <Link href={credential.link.href} className={linkClass}>
                    {credential.link.label}
                  </Link>
                )}
              </div>
            ))}
          </div>
          {showDrafts && (
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {draftCredentials.map((draft) => (
                <div
                  key={draft.title}
                  className="rounded-lg border border-dashed border-muted-foreground/50 p-5"
                >
                  <Badge variant="outline">仮置き・本番では非表示</Badge>
                  <h3 className="mt-3 font-semibold text-foreground">{draft.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {draft.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </SectionWrapper>

        <SectionWrapper id="inquiry" className={sectionClass}>
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-10">
            <h2 className={headingClass}>まずは、困っている作業を教えてください</h2>
            <p className="mt-4 max-w-2xl leading-loose text-foreground/80">
              何を頼むか決まっていなくても大丈夫です。時間がかかっている作業と、その頻度を書いていただけると話が早く進みます。顧客情報や社外秘の資料は、最初のメールには含めないでください。
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button asChild size="lg">
                <a href={mailto}>メールで相談する</a>
              </Button>
              <span className="text-sm break-all text-muted-foreground select-all">
                {profile.email}
              </span>
            </div>
            {profile.linkedin && (
              <p className="mt-6 text-sm text-muted-foreground">
                <a
                  href={`https://www.linkedin.com/in/${profile.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  LinkedIn
                </a>
                のメッセージでも受け付けています。
              </p>
            )}
          </div>
        </SectionWrapper>
      </main>
      <Footer />
    </>
  );
}

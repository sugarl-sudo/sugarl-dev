import type { Metadata } from "next";
import { Act } from "@/components/act";
import { DotField } from "@/components/dot-field";
import { Navigation } from "@/components/navigation";
import { PillLink } from "@/components/pill-link";
import { RowList } from "@/components/row-list";
import { Closing } from "@/components/closing";
import { Badge } from "@/components/ui/badge";
import {
  credentials,
  draftCredentials,
  inquiryMailto,
  processSteps,
  showDrafts,
  workExamples,
} from "@/lib/consulting";
import type { ShapeId } from "@/lib/dot-shapes";
import { getProfile } from "@/lib/get-data";
import { cn } from "@/lib/utils";

const title = "業務改善の相談 | 佐藤裕太";
const description =
  "リストの確認や週報の集計など、くり返しの手作業をAIで減らす仕組みを作ります。お話を伺うところから、試作、現場への導入まで一人で担当します。";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "ja_JP", type: "website" },
};

const SHAPES: ShapeId[] = ["sheet", "check"];
const COLORS = ["#ffd21f", "#ffd21f"];

const titleClass = "text-[clamp(2rem,5.4vw,3.75rem)] leading-tight font-black";
const sectionClass = "relative z-10 px-5 py-[clamp(4.5rem,8vw,7rem)] sm:px-[4vw]";

export default async function ConsultingPage() {
  const profile = await getProfile();
  const mailto = inquiryMailto(profile.email);

  return (
    <>
      <DotField shapes={SHAPES} colors={COLORS} mode="loop" />
      <Navigation />
      <main>
        <Act>
          <h1 className={titleClass}>くり返しの手作業を、AIで減らす仕組みを作ります</h1>
          <p className="mt-3">
            現場の作業を教えていただきながら小さく作り、本当に楽になるかを確かめます。お話を伺うところから導入まで一人で担当します。
          </p>
          <PillLink href={mailto} className="mt-4">
            メールで相談する
          </PillLink>
        </Act>

        <section id="examples" className={cn(sectionClass, "bg-paper")}>
          <h2 className={titleClass}>たとえば、こんな作業</h2>
          <p className="mt-4 max-w-[36em]">
            AIに任せきりにはせず、判断は人に残します。以下は相談内容の例で、導入実績ではありません。
          </p>
          <div className="mt-8 border-t-3 border-ink">
            {workExamples.map((example) => (
              <div
                key={example.task}
                className="grid gap-4 border-b-2 border-ink py-6 md:grid-cols-[1fr_1.2fr_1.2fr]"
              >
                <h3 className="text-xl leading-normal font-black sm:text-2xl">{example.task}</h3>
                {[
                  { label: "AIがすること", text: example.ai, color: "bg-poster-sky" },
                  { label: "人がすること", text: example.human, color: "bg-poster-pink" },
                ].map((part) => (
                  <div key={part.label} className={cn("p-5", part.color)}>
                    <p className="font-black">{part.label}</p>
                    <p className="mt-1 text-base leading-relaxed">{part.text}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section id="process" className={cn(sectionClass, "bg-poster-orange")}>
          <h2 className={titleClass}>進め方</h2>
          <ol className="mt-8 grid gap-10 lg:grid-cols-3">
            {processSteps.map((step, index) => (
              <li key={step.title} className="flex flex-col border-t-3 border-ink pt-4">
                <h3 className="text-2xl leading-normal font-black">
                  {index + 1}. {step.title}
                </h3>
                <p className="mt-2 mb-4 text-base leading-loose">{step.description}</p>
                <p className="mt-auto text-base font-bold">この段階で得られるもの：{step.outcome}</p>
              </li>
            ))}
          </ol>
          <p className="mt-12 max-w-[40em] bg-ink p-6 text-base leading-loose text-paper">
            お預かりするデータの範囲、外部のAIサービスに送ってよい情報、終了後の削除方法は、作業を始める前に取り決めます。
          </p>
        </section>

        <section id="background" className={cn(sectionClass, "bg-paper")}>
          <h2 className={titleClass}>これまでの実績</h2>
          <p className="mt-4 mb-8 max-w-[36em]">
            開発と研究の実績です。個人でお受けした業務改善の事例は、これから掲載していきます。
          </p>
          <RowList
            rows={credentials.map((credential) => ({
              id: credential.title,
              title: credential.title,
              lines: [credential.description],
              href: credential.link?.href,
              action: credential.link?.label,
            }))}
          />
          {showDrafts && (
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {draftCredentials.map((draft) => (
                <div key={draft.title} className="border-2 border-dashed border-ink p-5">
                  <Badge variant="outline">仮置き・本番では非表示</Badge>
                  <h3 className="mt-3 font-black">{draft.title}</h3>
                  <p className="mt-2 text-base leading-relaxed">{draft.description}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
      <Closing id="inquiry" title="まずは、困っている作業を教えてください" profile={profile}>
        <p className="mt-4 max-w-[36em]">
          何を頼むか決まっていなくても大丈夫です。時間がかかっている作業と、その頻度を書いていただけると話が早く進みます。顧客情報や社外秘の資料は、最初のメールには含めないでください。
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <PillLink href={mailto} className="bg-poster-yellow text-ink">
            メールで相談する
          </PillLink>
          <span className="break-all select-all">{profile.email}</span>
        </div>
        <p className="mt-4">LinkedInのメッセージでも受け付けています。</p>
      </Closing>
    </>
  );
}

# sugarl-dev

Yuta Sato のポートフォリオサイトです。https://sugarl-dev.vercel.app で公開しています。

- `/`：実績（論文、開発、経歴）
- `/consulting`：相談ページ

## 開発

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm lint
pnpm build
```

論文、経歴、開発の一覧は Notion から取得します。環境変数 `NOTION_API_KEY` などがない場合は `src/lib/data.ts` の内容を表示します。Notion の変更がサイトに出るまで、最大で1日ほどかかります。

構成とデザインの方針は [CLAUDE.md](CLAUDE.md) にあります。

## 公開

Vercel が GitHub と連携していて、ブランチへの push で確認用、`main` へのマージで本番のデプロイが作られます。

マージ後に本番が変わらないときは、`main` の最新コミットに Vercel のステータスが付いているかを確認してください。付いていなければデプロイ自体が作られていないので、Vercel の Deployments から同じ内容の確認用デプロイを「Promote to Production」で公開できます。

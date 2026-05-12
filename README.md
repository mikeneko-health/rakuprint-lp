# らくプリんと LP（採用案）

claude.ai/design ハンドオフ第2弾（`https://api.anthropic.com/v1/design/h/v0ed5QSKj_iE_6VnraAnbw`）を Next.js にポートしたもの。並走比較の結果、2026-05-11 にこの案を最終採用（旧 `candidates/d-design-handoff-v2/` を `final/` に昇格）。

## 技術スタック

- Next.js 16.2.4 (App Router) + TypeScript
- Tailwind CSS v4（実装は素のCSS主体。Tailwindは将来用に有効化のみ）
- `output: "export"` で静的生成
- フォント: Outfit + Noto Sans JP（Google Fonts）
- **画像アセットは使わない**（全部CSSで描画）

## ローカル起動

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # out/ に静的サイト生成
```

## デザイン方針

- **メンフィスデザイン**: 80年代の祝祭感、原色＋幾何学
- カラー: 赤 `#FF0066` / 青 `#0066FF` / 黄 `#FFED00` / ピンク `#FFB3D9` / ターコイズ `#00D4AA` / コーラル `#FF6B6B`
- **幾何学図形**: 円・三角・四角・ジグザグ・ストライプ・ドット
- **太いボーダー** + **オフセットシャドウ**（`box-shadow: 8px 8px 0 var(--black)`）
- **タイポグラフィ**: 太字 + 傾き・回転
- **アニメーション**: float・spin（背景）、ホバーで浮き＋シャドウ縮小、上に戻るボタン

## セクション構成

1. Hero（`できた！が、つぎの一枚を呼びたくなる。`、背景ターコイズ）
2. Genre Strip（そろばん主役、グリッド3カラム）
3. Learning Path（4ステップの成長階段）
4. Print List（タブ切替、無料/準備中バッジ）
5. Money Education（お金カリキュラム7章）
6. Random Generation（3つの機能カード）
7. Paid + Social（統合: noteパック予告 + SNS導線）
8. Features（続けやすい3つの工夫）
9. Operator（運営者・コンパクト版）
10. FAQ（3項目）
11. Footer

## GitHub Pages デプロイ手順

このプロジェクトには [.github/workflows/deploy.yml](.github/workflows/deploy.yml) が設定済みで、`main` ブランチへの push で自動デプロイされます。

### 初回セットアップ（Aya が行う作業）

1. **GitHub でリポジトリを作成**（例: `rakuprint-lp`）
2. **このディレクトリで git 初期化**:
   ```bash
   cd 副業/らくプリ-LP/final
   git init -b main
   git add .
   git commit -m "Initial commit: 採用版 LP"
   git remote add origin https://github.com/<USERNAME>/rakuprint-lp.git
   git push -u origin main
   ```
3. **GitHub の Settings → Pages**:
   - Source: **GitHub Actions** を選択（"Deploy from a branch" ではない）
4. push 後、Actions タブで `Deploy to GitHub Pages` の進行を確認
5. 完了すると `https://<USERNAME>.github.io/rakuprint-lp/` で公開

### 独自ドメインを使う場合

1. ドメインを取得（例: `rakuprin.com`）
2. ドメインの DNS で `CNAME` または `A` レコードを GitHub Pages に向ける（[公式手順](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)）
3. リポジトリの Settings → Pages → Custom domain にドメインを入力
4. `final/public/CNAME` を作成し、ドメインを1行で書く（例: `rakuprin.com`）
5. 独自ドメインなら `basePath` は不要（workflow が自動で空文字を出力）

### basePath の動作

- `next.config.ts` は `process.env.NEXT_PUBLIC_BASE_PATH` を読む
- ローカル開発: 環境変数なし → `/` で動く
- GitHub Pages（`username.github.io/repo`）: workflow が `/repo` を自動注入
- 独自ドメイン or `username.github.io` ルート: workflow の `configure-pages` が空文字を出力 → `/` で動く

## 残タスク（外部素材待ち）

- [ ] ロゴ確定 — [../docs/logo-brief.md](../docs/logo-brief.md) を ChatGPT に投げて作成
- [ ] note プロフィール URL
- [ ] X アカウント URL（@rakuprint プレースホルダ）
- [ ] お問い合わせ手段（メール or フォーム）
- [ ] プライバシーポリシーページ（既存 `../docs/privacy-policy.md` を `/privacy/` として公開）
- [ ] OG画像（ロゴ確定後に作成、`public/og.png` に配置 → `layout.tsx` で参照）

## 元ファイル

- 設計書: `../../らくプリント/design-extract/rakuprint-g/project/hero.html`
- チャット履歴: `../../らくプリント/design-extract/rakuprint-g/chats/chat1.md`

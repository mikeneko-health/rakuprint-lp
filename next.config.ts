import type { NextConfig } from "next";

/**
 * GitHub Pages へ静的サイトとして書き出す設定。
 *
 * basePath は環境変数 NEXT_PUBLIC_BASE_PATH で切替:
 *  - 独自ドメインまたはローカル開発: 環境変数なし → "/" で動く
 *  - username.github.io/repo 形式: NEXT_PUBLIC_BASE_PATH=/repo を渡してビルド
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;

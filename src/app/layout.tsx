import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "らくプリんと | できた！が、つぎの一枚を呼びたくなる。",
  description:
    "幼児から高校生まで。家庭学習の、続けやすい伴走者。そろばん・算数・お金・英語・国語・幼児・知育のプリントを家庭学習向けに無料配布。",
  openGraph: {
    title: "らくプリんと | できた！が、つぎの一枚を呼びたくなる。",
    description: "幼児から高校生まで、家庭学習の伴走者。",
    type: "website",
    locale: "ja_JP",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@700;800;900&family=Noto+Sans+JP:wght@700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

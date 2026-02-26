import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "4コマ広場 - 絵が描けなくても漫画家になれる",
  description: "AIの力で誰でも4コマ漫画を作成・公開。コミュニティで共有して、あなたの漫画家デビューを応援します。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased">{children}</body>
    </html>
  );
}

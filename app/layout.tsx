import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const headerStore = await headers();
  const host = headerStore.get("host") || "codex-wallpaper-studio.xuquanjun1.chatgpt.site";
  const protocol = host.startsWith("localhost") ? "http" : "https";
  const image = `${protocol}://${host}/og.png`;
  return {
    title: "Codex Wallpaper Studio — Windows 与 macOS 主题下载",
    description: "免费下载 Codex Desktop 壁纸主题包，支持 Windows 与 macOS，一键安装并可随时恢复默认外观。",
    openGraph: {
      title: "Codex Wallpaper Studio",
      description: "让你的 Codex 拥有自己的氛围。Windows 与 macOS 主题免费下载。",
      images: [{ url: image, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Codex Wallpaper Studio",
      description: "Windows 与 macOS Codex Desktop 主题免费下载。",
      images: [image],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}

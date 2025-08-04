import type React from "react"
import "./globals.css"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import ChatWidget from "@/components/chat-widget"
import Header from "@/components/header" // ヘッダーをインポート

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "ファンマーケティングアプリ",
  description: "顧客のファン化を促進し、継続的な関係を構築するアプリ",
    generator: 'v0.dev'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="flex flex-col min-h-screen">
            <Header /> {/* ヘッダーを配置 */}
            <main className="flex-1 flex flex-col">{children}</main> {/* メインコンテンツをflex-1で囲む */}
            <ChatWidget />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}

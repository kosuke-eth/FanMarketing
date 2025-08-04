import { NextResponse } from "next/server"

export async function GET() {
  // 簡易的なモック動画データ
  const mockVideos = [
    {
      id: "v1",
      title: "ブランドストーリー：私たちのこだわり",
      description: "当ブランドの歴史と、製品への情熱をご紹介します。",
      youtubeId: "dQw4w9WgXcQ", // Rick Astley - Never Gonna Give You Up (Placeholder)
      points: 30,
    },
    {
      id: "v2",
      title: "新商品「〇〇」の使い方",
      description: "新商品の特徴と、効果的な使い方を詳しく解説します。",
      youtubeId: "dQw4w9WgXcQ", // Another placeholder
      points: 25,
    },
    {
      id: "v3",
      title: "お客様の声：愛用者のインタビュー",
      description: "当ブランド製品をご愛用いただいているお客様の生の声をお届けします。",
      youtubeId: "dQw4w9WgXcQ", // Another placeholder
      points: 20,
    },
  ]
  return NextResponse.json(mockVideos, { status: 200 })
}

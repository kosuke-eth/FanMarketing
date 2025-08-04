import { NextResponse } from "next/server"

export async function GET(request: Request) {
  // ユーザーIDは実際には認証情報から取得
  const userId = "user-123" // モックユーザーID

  // 簡易的なモックデータ
  const mockPointsData = {
    currentPoints: 1500,
    history: [
      { id: "h1", type: "レシート承認", amount: 100, date: "2025-07-20 10:30", description: "レシートアップロード" },
      { id: "h2", type: "クイズ正解", amount: 50, date: "2025-07-19 15:00", description: "ブランドクイズに正解" },
      { id: "h3", type: "動画視聴", amount: 20, date: "2025-07-18 11:45", description: "新商品紹介動画を視聴" },
      { id: "h4", type: "クーポン交換", amount: -500, date: "2025-07-17 09:00", description: "10%OFFクーポンと交換" },
      { id: "h5", type: "ログインボーナス", amount: 10, date: "2025-07-16 08:00", description: "デイリーログイン" },
    ],
  }

  return NextResponse.json(mockPointsData, { status: 200 })
}

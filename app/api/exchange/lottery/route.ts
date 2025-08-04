import { NextResponse } from "next/server"

// GET request to fetch available lottery products
export async function GET() {
  try {
    const lotteryProducts = [
      {
        id: "lp1",
        name: "限定Tシャツ",
        description: "抽選で当たる、非売品の限定Tシャツです。",
        imageUrl: "/placeholder.svg?height=150&width=200&text=限定Tシャツ",
        requiredPoints: 200,
        drawDate: "2025-08-15",
      },
      {
        id: "lp2",
        name: "ブランドロゴ入りタンブラー",
        description: "普段使いに最適な、ブランドロゴ入りのオリジナルタンブラーです。",
        imageUrl: "/placeholder.svg?height=150&width=200&text=タンブラー",
        requiredPoints: 100,
        drawDate: "2025-08-20",
      },
    ]
    return NextResponse.json(lotteryProducts, { status: 200 })
  } catch (error) {
    console.error("Error fetching lottery products:", error)
    return NextResponse.json({ error: "抽選商品の取得に失敗しました。" }, { status: 500 })
  }
}

// POST request to participate in a lottery
export async function POST(request: Request) {
  try {
    const { productId, userId, pointsUsed } = await request.json()

    if (!productId || !userId || typeof pointsUsed !== "number") {
      return NextResponse.json({ error: "無効なリクエストです。" }, { status: 400 })
    }

    // 実際にはユーザーのポイントを減らし、抽選参加を記録する処理
    console.log(`抽選参加リクエスト: Product ID=${productId}, User ID=${userId}, 使用ポイント=${pointsUsed}`)

    // Simulate point deduction and lottery entry
    await new Promise((resolve) => setTimeout(resolve, 500))

    // 例: ユーザーが十分なポイントを持っているか確認 (モック)
    const userHasEnoughPoints = true // Replace with actual check

    if (!userHasEnoughPoints) {
      return NextResponse.json({ error: "ポイントが不足しています。" }, { status: 400 })
    }

    return NextResponse.json({ message: "抽選に参加しました！", productId }, { status: 200 })
  } catch (error) {
    console.error("Error participating in lottery:", error)
    return NextResponse.json({ error: "抽選参加中にエラーが発生しました。" }, { status: 500 })
  }
}

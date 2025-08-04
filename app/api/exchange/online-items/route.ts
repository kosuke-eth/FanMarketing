import { NextResponse } from "next/server"

// GET request to fetch available online items for exchange
export async function GET() {
  try {
    const onlineItems = [
      {
        id: "oi1",
        name: "オリジナル壁紙セット",
        description: "スマートフォンやPCで使える限定デザインの壁紙セットです。",
        imageUrl: "/placeholder.svg?height=150&width=200&text=壁紙",
        requiredPoints: 100,
      },
      {
        id: "oi2",
        name: "限定デジタルスタンプ",
        description: "SNSやメッセージアプリで使える、ブランドオリジナルのデジタルスタンプです。",
        imageUrl: "/placeholder.svg?height=150&width=200&text=スタンプ",
        requiredPoints: 150,
      },
      {
        id: "oi3",
        name: "オンラインイベント参加権",
        description: "ブランドのオンラインイベントに優先的に参加できる権利です。",
        imageUrl: "/placeholder.svg?height=150&width=200&text=イベント",
        requiredPoints: 300,
      },
    ]
    return NextResponse.json(onlineItems, { status: 200 })
  } catch (error) {
    console.error("Error fetching online items:", error)
    return NextResponse.json({ error: "オンラインアイテムの取得に失敗しました。" }, { status: 500 })
  }
}

// POST request to exchange points for an online item
export async function POST(request: Request) {
  try {
    const { itemId, userId, pointsUsed } = await request.json()

    if (!itemId || !userId || typeof pointsUsed !== "number") {
      return NextResponse.json({ error: "無効なリクエストです。" }, { status: 400 })
    }

    // 実際にはユーザーのポイントを減らし、アイテムを付与する処理
    console.log(`オンラインアイテム交換リクエスト: Item ID=${itemId}, User ID=${userId}, 使用ポイント=${pointsUsed}`)

    // Simulate point deduction and item issuance
    await new Promise((resolve) => setTimeout(resolve, 500))

    // 例: ユーザーが十分なポイントを持っているか確認 (モック)
    const userHasEnoughPoints = true // Replace with actual check

    if (!userHasEnoughPoints) {
      return NextResponse.json({ error: "ポイントが不足しています。" }, { status: 400 })
    }

    return NextResponse.json({ message: "アイテムを獲得しました！", itemId }, { status: 200 })
  } catch (error) {
    console.error("Error exchanging online item:", error)
    return NextResponse.json({ error: "オンラインアイテム交換中にエラーが発生しました。" }, { status: 500 })
  }
}

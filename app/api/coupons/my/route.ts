import { NextResponse } from "next/server"

// GET request to fetch user's acquired coupons
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ error: "ユーザーIDが必要です。" }, { status: 400 })
    }

    // In a real application, fetch user's acquired coupons from a database
    const userCoupons = [
      {
        id: "uc1",
        couponId: "c1",
        name: "全商品10%OFFクーポン",
        code: "DISCOUNT10",
        expiryDate: "2025-12-31",
        status: "active", // active, used, expired
        usageConditions: "オンラインストア、実店舗で利用可能。他のクーポンとの併用不可。",
      },
      {
        id: "uc2",
        couponId: "c2",
        name: "送料無料クーポン",
        code: "FREESHIP",
        expiryDate: "2025-11-30",
        status: "active",
        usageConditions: "オンラインストアのみ利用可能。",
      },
      {
        id: "uc3",
        couponId: "c1",
        name: "全商品10%OFFクーポン",
        code: "USEDCOUPON",
        expiryDate: "2025-10-15",
        status: "used",
        usageConditions: "オンラインストア、実店舗で利用可能。他のクーポンとの併用不可。",
      },
    ]
    return NextResponse.json(userCoupons, { status: 200 })
  } catch (error) {
    console.error("Error fetching user coupons:", error)
    return NextResponse.json({ error: "マイクーポンの取得に失敗しました。" }, { status: 500 })
  }
}

// POST request to redeem a coupon (mark as used)
export async function POST(request: Request) {
  try {
    const { userCouponId, userId } = await request.json()

    if (!userCouponId || !userId) {
      return NextResponse.json({ error: "無効なリクエストです。" }, { status: 400 })
    }

    // In a real application, you would:
    // 1. Authenticate the user.
    // 2. Verify the user owns the coupon and it's active.
    // 3. Mark the coupon as 'used' in the database.
    // 4. Implement a mechanism for in-store redemption (e.g., QR code scan by staff).
    console.log(`クーポン利用リクエスト: User Coupon ID=${userCouponId}, User ID=${userId}`)

    // Simulate coupon redemption
    await new Promise((resolve) => setTimeout(resolve, 500))

    return NextResponse.json({ message: "クーポンが利用されました。", userCouponId }, { status: 200 })
  } catch (error) {
    console.error("Error redeeming coupon:", error)
    return NextResponse.json({ error: "クーポン利用処理中にエラーが発生しました。" }, { status: 500 })
  }
}

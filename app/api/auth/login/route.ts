import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    // 簡易的なモック認証
    if (email === "test@example.com" && password === "password") {
      // 成功時のレスポンス
      return NextResponse.json(
        { success: true, message: "ログイン成功", user: { id: "user-123", email: email } },
        { status: 200 },
      )
    } else {
      // 失敗時のレスポンス
      return NextResponse.json(
        { success: false, error: "メールアドレスまたはパスワードが間違っています。" },
        { status: 401 },
      )
    }
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ success: false, error: "サーバーエラーが発生しました。" }, { status: 500 })
  }
}

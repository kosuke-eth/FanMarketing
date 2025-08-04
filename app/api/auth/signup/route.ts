import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    // 簡易的なモック登録
    if (!email || !password) {
      return NextResponse.json({ success: false, error: "メールアドレスとパスワードは必須です。" }, { status: 400 })
    }

    // 実際にはデータベースにユーザーを保存する
    console.log(`新規ユーザー登録: Email=${email}, Password=${password}`)

    // 成功時のレスポンス
    return NextResponse.json(
      { success: true, message: "ユーザー登録が完了しました。", user: { id: "new-user-" + Date.now(), email: email } },
      { status: 201 },
    )
  } catch (error) {
    console.error("Signup error:", error)
    return NextResponse.json({ success: false, error: "サーバーエラーが発生しました。" }, { status: 500 })
  }
}

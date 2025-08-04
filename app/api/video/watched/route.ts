import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const { videoId, userId } = await request.json()

    if (!videoId || !userId) {
      return NextResponse.json({ error: "無効なリクエストです。" }, { status: 400 })
    }

    // In a real application, you would:
    // 1. Verify the video was actually watched (e.g., 80% completion).
    // 2. Check if the user has already received points for this video.
    // 3. Award points using the points/earn API or directly update the database.
    console.log(`動画視聴完了リクエスト: Video ID=${videoId}, User ID=${userId}`)

    const pointsToAward = 20 // Example points for watching a video

    // Simulate point awarding
    await fetch(`${request.url.split("/api/video/watched")[0]}/api/points/earn`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "video_watched", amount: pointsToAward, videoId }),
    })

    return NextResponse.json(
      { message: "動画視聴完了！ポイントを獲得しました。", pointsAwarded: pointsToAward },
      { status: 200 },
    )
  } catch (error) {
    console.error("Error marking video as watched:", error)
    return NextResponse.json({ error: "動画視聴完了処理中にエラーが発生しました。" }, { status: 500 })
  }
}

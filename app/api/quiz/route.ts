import { NextResponse } from "next/server"

// GET request to fetch quiz questions
export async function GET() {
  try {
    // In a real application, fetch quizzes from a database
    const quizzes = [
      {
        id: "q1",
        question: "当ブランドの創業年は？",
        options: ["1980年", "1995年", "2000年", "2010年"],
        correctAnswer: "1995年",
        explanation: "当ブランドは1995年に〇〇で創業しました。",
        points: 50,
      },
      {
        id: "q2",
        question: "当ブランドの代表的な商品は？",
        options: ["プレミアムコーヒー", "オーガニックコットンTシャツ", "手作り石鹸", "スマートウォッチ"],
        correctAnswer: "オーガニックコットンTシャツ",
        explanation: "オーガニックコットンTシャツは、肌触りと環境への配慮で人気です。",
        points: 30,
      },
    ]
    return NextResponse.json(quizzes, { status: 200 })
  } catch (error) {
    console.error("Error fetching quizzes:", error)
    return NextResponse.json({ error: "クイズの取得に失敗しました。" }, { status: 500 })
  }
}

// POST request to submit quiz answer and award points
export async function POST(request: Request) {
  try {
    const { quizId, userAnswer } = await request.json()

    // In a real application, validate answer against stored correct answer
    // and then call the points/earn API or directly update points.
    const mockCorrectAnswer = "1995年" // For quizId "q1"
    const pointsToAward = 50 // For quizId "q1"

    if (userAnswer === mockCorrectAnswer) {
      // Simulate point awarding
      await fetch(`${request.url.split("/api/quiz")[0]}/api/points/earn`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "quiz_correct", amount: pointsToAward, quizId }),
      })
      return NextResponse.json(
        { message: "正解です！ポイントを獲得しました。", correct: true, pointsAwarded: pointsToAward },
        { status: 200 },
      )
    } else {
      return NextResponse.json({ message: "不正解です。", correct: false }, { status: 200 })
    }
  } catch (error) {
    console.error("Error submitting quiz:", error)
    return NextResponse.json({ error: "クイズの回答処理中にエラーが発生しました。" }, { status: 500 })
  }
}

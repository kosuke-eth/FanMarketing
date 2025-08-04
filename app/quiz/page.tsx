"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Loader2, Lightbulb, CheckCircle, XCircle } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface Quiz {
  id: string
  question: string
  options: string[]
  correctAnswer: string
  explanation: string
  points: number
}

export default function QuizPage() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([])
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isResultDialogOpen, setIsResultDialogOpen] = useState(false)
  const [quizResult, setQuizResult] = useState<{ correct: boolean; pointsAwarded?: number; message: string } | null>(
    null,
  )

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const response = await fetch("/api/quiz")
        if (!response.ok) {
          throw new Error("クイズの取得に失敗しました。")
        }
        const data: Quiz[] = await response.json()
        setQuizzes(data)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }
    fetchQuizzes()
  }, [])

  const currentQuiz = quizzes[currentQuizIndex]

  const handleSubmitAnswer = async () => {
    if (!selectedAnswer) {
      setError("回答を選択してください。")
      return
    }
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/quiz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ quizId: currentQuiz.id, userAnswer: selectedAnswer }),
      })

      if (!response.ok) {
        throw new Error("回答の送信に失敗しました。")
      }

      const data = await response.json()
      setQuizResult(data)
      setIsResultDialogOpen(true)
      setIsAnswered(true)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleNextQuiz = () => {
    setIsResultDialogOpen(false)
    setSelectedAnswer(null)
    setIsAnswered(false)
    setQuizResult(null)
    if (currentQuizIndex < quizzes.length - 1) {
      setCurrentQuizIndex((prev) => prev + 1)
    } else {
      // 全てのクイズが終了した場合の処理
      alert("全てのクイズが終了しました！")
      setCurrentQuizIndex(0) // 最初に戻るか、別のページへリダイレクト
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] p-4 bg-gray-50 dark:bg-gray-950">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-gray-600 dark:text-gray-400">クイズを読み込み中...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] p-4 bg-gray-50 dark:bg-gray-950">
        <p className="text-red-500">{error}</p>
      </div>
    )
  }

  if (quizzes.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] p-4 bg-gray-50 dark:bg-gray-950">
        <p className="text-gray-600 dark:text-gray-400">現在、利用可能なクイズはありません。</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center min-h-[calc(100vh-64px)] p-4 md:p-8 bg-gray-50 dark:bg-gray-950">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-gray-200">クイズに挑戦</h1>

      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl font-semibold flex items-center gap-2">
            <Lightbulb className="w-6 h-6 text-primary" />
            クイズ {currentQuizIndex + 1} / {quizzes.length}
          </CardTitle>
          <CardDescription className="mt-2 text-lg">{currentQuiz.question}</CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup
            onValueChange={setSelectedAnswer}
            value={selectedAnswer || ""}
            className="grid gap-3"
            disabled={isAnswered}
          >
            {currentQuiz.options.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <RadioGroupItem value={option} id={`option-${index}`} />
                <Label htmlFor={`option-${index}`} className="text-base cursor-pointer">
                  {option}
                </Label>
              </div>
            ))}
          </RadioGroup>
          {error && <p className="text-red-500 text-sm mt-4">{error}</p>}
        </CardContent>
        <CardFooter>
          <Button onClick={handleSubmitAnswer} disabled={!selectedAnswer || isAnswered || isLoading} className="w-full">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                送信中...
              </>
            ) : (
              "回答を送信"
            )}
          </Button>
        </CardFooter>
      </Card>

      {/* Result Dialog */}
      {quizResult && (
        <AlertDialog open={isResultDialogOpen} onOpenChange={setIsResultDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader className="flex flex-col items-center text-center">
              {quizResult.correct ? (
                <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
              ) : (
                <XCircle className="w-16 h-16 text-red-500 mb-4" />
              )}
              <AlertDialogTitle className="text-2xl font-bold">
                {quizResult.correct ? "正解！" : "残念！不正解"}
              </AlertDialogTitle>
              <AlertDialogDescription>
                {quizResult.message}
                {quizResult.correct && quizResult.pointsAwarded && (
                  <p className="mt-2 text-lg font-semibold text-primary">
                    +{quizResult.pointsAwarded} ポイントを獲得しました！
                  </p>
                )}
                <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">解説: {currentQuiz.explanation}</p>
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter className="flex justify-center">
              <AlertDialogAction onClick={handleNextQuiz}>
                {currentQuizIndex < quizzes.length - 1 ? "次のクイズへ" : "クイズを終了"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}
    </div>
  )
}

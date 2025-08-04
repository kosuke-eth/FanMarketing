"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Loader2, Award } from "lucide-react"

interface PointHistoryEntry {
  id: string
  type: string
  amount: number
  date: string
  description: string
}

interface PointsData {
  currentPoints: number
  history: PointHistoryEntry[]
}

export default function PointsPage() {
  const [pointsData, setPointsData] = useState<PointsData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchPointsData = async () => {
      try {
        const response = await fetch("/api/user/points")
        if (!response.ok) {
          throw new Error("ポイントデータの取得に失敗しました。")
        }
        const data: PointsData = await response.json()
        setPointsData(data)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }
    fetchPointsData()
  }, [])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] p-4 bg-gray-50 dark:bg-gray-950">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-gray-600 dark:text-gray-400">ポイントデータを読み込み中...</p>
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

  if (!pointsData) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] p-4 bg-gray-50 dark:bg-gray-950">
        <p className="text-gray-600 dark:text-gray-400">ポイントデータがありません。</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center min-h-[calc(100vh-64px)] p-4 md:p-8 bg-gray-50 dark:bg-gray-950">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-gray-200">ポイント</h1>

      <Card className="w-full max-w-2xl mb-8 shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">現在の保有ポイント</CardTitle>
          <Award className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-5xl font-bold text-primary">{pointsData.currentPoints} pt</div>
          <p className="text-xs text-muted-foreground mt-1">
            次のクーポン交換まであと {Math.max(0, 500 - pointsData.currentPoints)} pt
          </p>
        </CardContent>
      </Card>

      <Card className="w-full max-w-2xl shadow-lg">
        <CardHeader>
          <CardTitle>ポイント獲得・利用履歴</CardTitle>
          <CardDescription>これまでのポイントの動きを確認できます。</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>日付</TableHead>
                  <TableHead>種別</TableHead>
                  <TableHead>内容</TableHead>
                  <TableHead className="text-right">ポイント</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pointsData.history.map((entry) => (
                  <TableRow key={entry.id}>
                    <TableCell className="whitespace-nowrap">{entry.date.split(" ")[0]}</TableCell>
                    <TableCell>
                      <Badge variant={entry.amount > 0 ? "default" : "outline"}>{entry.type}</Badge>
                    </TableCell>
                    <TableCell>{entry.description}</TableCell>
                    <TableCell
                      className={`${entry.amount > 0 ? "text-green-600" : "text-red-600"} text-right font-medium`}
                    >
                      {entry.amount > 0 ? `+${entry.amount}` : entry.amount} pt
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

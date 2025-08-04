"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Loader2, CheckCircle } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface VideoItem {
  id: string
  title: string
  description: string
  youtubeId: string
  points: number
}

export default function VideoPage() {
  const [videos, setVideos] = useState<VideoItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [watchedVideos, setWatchedVideos] = useState<Set<string>>(new Set())
  const [isPointAwardedDialogOpen, setIsPointAwardedDialogOpen] = useState(false)
  const [awardedPoints, setAwardedPoints] = useState(0)
  const [awardedVideoTitle, setAwardedVideoTitle] = useState("")

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await fetch("/api/videos")
        if (!response.ok) {
          throw new Error("動画リストの取得に失敗しました。")
        }
        const data: VideoItem[] = await response.json()
        setVideos(data)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }
    fetchVideos()

    // ローカルストレージから視聴済み動画をロード
    const storedWatched = localStorage.getItem("watchedVideos")
    if (storedWatched) {
      setWatchedVideos(new Set(JSON.parse(storedWatched)))
    }
  }, [])

  const handleVideoWatched = async (videoId: string, points: number, title: string) => {
    if (watchedVideos.has(videoId)) {
      console.log("この動画はすでに視聴済みです。")
      return
    }

    // 実際には動画プレイヤーのイベントで視聴完了を検知
    // ここではボタンクリックでシミュレート
    setIsLoading(true)
    try {
      const response = await fetch("/api/video/watched", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ videoId, userId: "mock-user-id" }), // 実際は認証済みのユーザーID
      })

      if (!response.ok) {
        throw new Error("ポイント付与に失敗しました。")
      }

      const data = await response.json()
      if (data.pointsAwarded) {
        setAwardedPoints(data.pointsAwarded)
        setAwardedVideoTitle(title)
        setIsPointAwardedDialogOpen(true)
        setWatchedVideos((prev) => {
          const newSet = new Set(prev).add(videoId)
          localStorage.setItem("watchedVideos", JSON.stringify(Array.from(newSet)))
          return newSet
        })
      }
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] p-4 bg-gray-50 dark:bg-gray-950">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-gray-600 dark:text-gray-400">動画リストを読み込み中...</p>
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

  if (videos.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] p-4 bg-gray-50 dark:bg-gray-950">
        <p className="text-gray-600 dark:text-gray-400">現在、利用可能な動画はありません。</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center min-h-[calc(100vh-64px)] p-4 md:p-8 bg-gray-50 dark:bg-gray-950">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-gray-200">動画を視聴</h1>
      <p className="text-md text-center text-gray-600 dark:text-gray-400 mb-8 max-w-xl">
        動画を視聴して、ブランドの魅力を深く知り、ポイントを獲得しましょう！
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
        {videos.map((video) => (
          <Card key={video.id} className="flex flex-col shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg">{video.title}</CardTitle>
              <CardDescription>{video.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <AspectRatio ratio={16 / 9} className="bg-muted rounded-md overflow-hidden">
                <iframe
                  src={`https://www.youtube.com/embed/${video.youtubeId}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </AspectRatio>
            </CardContent>
            <CardFooter className="flex justify-between items-center">
              <span className="text-sm font-medium text-primary">+{video.points} ポイント</span>
              <Button
                onClick={() => handleVideoWatched(video.id, video.points, video.title)}
                disabled={watchedVideos.has(video.id) || isLoading}
              >
                {watchedVideos.has(video.id) ? "視聴済み" : "視聴完了でポイント獲得"}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Point Awarded Dialog */}
      <AlertDialog open={isPointAwardedDialogOpen} onOpenChange={setIsPointAwardedDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader className="flex flex-col items-center text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
            <AlertDialogTitle className="text-2xl font-bold">ポイント獲得！</AlertDialogTitle>
            <AlertDialogDescription>
              「{awardedVideoTitle}」の視聴が完了し、
              <span className="font-semibold text-primary">+{awardedPoints} ポイント</span>
              を獲得しました！
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex justify-center">
            <AlertDialogAction onClick={() => setIsPointAwardedDialogOpen(false)}>閉じる</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

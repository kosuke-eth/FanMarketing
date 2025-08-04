"use client"

import type React from "react"

import { useState, useRef } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Loader2, Camera, CheckCircle } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface OCRResult {
  storeName: string
  purchaseDate: string
  items: { name: string; price: number; quantity: number }[]
  totalAmount: number
}

export default function ReceiptUploader() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [ocrResult, setOcrResult] = useState<OCRResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false)
  const [isResultDialogOpen, setIsResultDialogOpen] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setSelectedImage(file)
      setImagePreviewUrl(URL.createObjectURL(file))
      setOcrResult(null)
      setError(null)
    }
  }

  const handleUpload = async () => {
    if (!selectedImage) {
      setError("レシート画像を選択してください。")
      return
    }

    setIsLoading(true)
    setError(null)
    setOcrResult(null)

    const formData = new FormData()
    formData.append("receiptImage", selectedImage)

    try {
      const response = await fetch("/api/receipt/upload", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "レシートの読み取りに失敗しました。")
      }

      const data: OCRResult = await response.json()
      setOcrResult(data)
      setIsConfirmDialogOpen(true) // Open confirmation dialog
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleConfirmReceipt = async () => {
    setIsConfirmDialogOpen(false)
    setIsLoading(true) // Show loading while processing confirmation

    try {
      // In a real app, you'd send the confirmed OCR data to your backend
      // to validate against product master, check for duplicates, and award points.
      // For this example, we'll simulate point awarding.
      const pointsResponse = await fetch("/api/points/earn", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "receipt_approved",
          amount: 100, // Example points
          receiptData: ocrResult,
        }),
      })

      if (!pointsResponse.ok) {
        const errorData = await pointsResponse.json()
        throw new Error(errorData.error || "ポイント付与に失敗しました。")
      }

      setIsResultDialogOpen(true) // Show success dialog
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
      setSelectedImage(null)
      setImagePreviewUrl(null)
      setOcrResult(null)
      if (fileInputRef.current) {
        fileInputRef.current.value = "" // Clear file input
      }
    }
  }

  const handleCancelConfirmation = () => {
    setIsConfirmDialogOpen(false)
    // Optionally reset state or allow user to re-upload/correct
    setSelectedImage(null)
    setImagePreviewUrl(null)
    setOcrResult(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = "" // Clear file input
    }
  }

  return (
    <Card className="w-full max-w-md p-6 shadow-lg">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">レシートをアップロード</CardTitle>
        <CardDescription className="text-gray-500">カメラで撮影するか、画像を選択してください。</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        <div className="w-full">
          <Label htmlFor="receipt-image" className="sr-only">
            レシート画像
          </Label>
          <Input
            id="receipt-image"
            type="file"
            accept="image/*"
            capture="environment" // Suggests camera on mobile
            onChange={handleImageChange}
            ref={fileInputRef}
            className="hidden"
          />
          <Button
            onClick={() => fileInputRef.current?.click()}
            className="w-full flex items-center justify-center gap-2"
            variant="outline"
          >
            <Camera className="w-5 h-5" />
            レシートを撮影/選択
          </Button>
        </div>

        {imagePreviewUrl && (
          <div className="w-full max-w-xs border rounded-lg overflow-hidden">
            <Image
              src={imagePreviewUrl || "/placeholder.svg"}
              alt="レシートプレビュー"
              width={300}
              height={400}
              layout="responsive"
              objectFit="contain"
              className="max-h-96"
            />
          </div>
        )}

        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        <Button onClick={handleUpload} disabled={!selectedImage || isLoading} className="w-full">
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              読み取り中...
            </>
          ) : (
            "レシートを読み取る"
          )}
        </Button>
      </CardContent>

      {/* OCR Confirmation Dialog */}
      {ocrResult && (
        <AlertDialog open={isConfirmDialogOpen} onOpenChange={setIsConfirmDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>読み取り結果の確認</AlertDialogTitle>
              <AlertDialogDescription>
                以下の内容でレシートが読み取られました。内容に誤りがないか確認し、必要であれば修正してください。
              </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="grid gap-4 py-4">
              <div>
                <Label htmlFor="storeName">店舗名</Label>
                <Input
                  id="storeName"
                  value={ocrResult.storeName}
                  onChange={(e) => setOcrResult({ ...ocrResult, storeName: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="purchaseDate">購入日時</Label>
                <Input
                  id="purchaseDate"
                  value={ocrResult.purchaseDate}
                  onChange={(e) => setOcrResult({ ...ocrResult, purchaseDate: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="items">購入商品</Label>
                <Textarea
                  id="items"
                  value={ocrResult.items
                    .map((item) => `${item.name} (${item.quantity}点) - ${item.price}円`)
                    .join("\n")}
                  onChange={(e) => {
                    // Simplified update for demo, in real app parse back to array
                    const newItems = e.target.value.split("\n").map((line) => {
                      const match = line.match(/(.*) $$(\d+)点$$ - (\d+)円/)
                      if (match) {
                        return { name: match[1], quantity: Number.parseInt(match[2]), price: Number.parseInt(match[3]) }
                      }
                      return { name: line, quantity: 1, price: 0 } // Fallback
                    })
                    setOcrResult({ ...ocrResult, items: newItems })
                  }}
                  rows={5}
                />
              </div>
              <div>
                <Label htmlFor="totalAmount">合計金額</Label>
                <Input
                  id="totalAmount"
                  type="number"
                  value={ocrResult.totalAmount}
                  onChange={(e) => setOcrResult({ ...ocrResult, totalAmount: Number.parseFloat(e.target.value) })}
                />
              </div>
            </div>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={handleCancelConfirmation}>キャンセル</AlertDialogCancel>
              <AlertDialogAction onClick={handleConfirmReceipt}>この内容で確定</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}

      {/* Result Dialog */}
      <AlertDialog open={isResultDialogOpen} onOpenChange={setIsResultDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader className="flex flex-col items-center text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
            <AlertDialogTitle className="text-2xl font-bold">レシートの登録が完了しました！</AlertDialogTitle>
            <AlertDialogDescription>
              ポイントが付与されました。引き続きアプリをお楽しみください。
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex justify-center">
            <AlertDialogAction onClick={() => setIsResultDialogOpen(false)}>閉じる</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  )
}

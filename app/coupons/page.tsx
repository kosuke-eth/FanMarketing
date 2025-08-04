"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Loader2, Gift, CheckCircle } from "lucide-react"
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

interface Coupon {
  id: string
  name: string
  description: string
  requiredPoints: number
  expiryDate: string
  usageConditions: string
}

interface UserCoupon {
  id: string
  couponId: string
  name: string
  code: string
  expiryDate: string
  status: "active" | "used" | "expired"
  usageConditions: string
}

interface OnlineItem {
  id: string
  name: string
  description: string
  imageUrl: string
  requiredPoints: number
}

interface LotteryProduct {
  id: string
  name: string
  description: string
  imageUrl: string
  requiredPoints: number
  drawDate: string
}

export default function ExchangePage() {
  const [availableCoupons, setAvailableCoupons] = useState<Coupon[]>([])
  const [onlineItems, setOnlineItems] = useState<OnlineItem[]>([])
  const [lotteryProducts, setLotteryProducts] = useState<LotteryProduct[]>([])
  const [myCoupons, setMyCoupons] = useState<UserCoupon[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentPoints, setCurrentPoints] = useState(0)

  // クーポン交換用State
  const [isCouponExchangeConfirmDialogOpen, setIsCouponExchangeConfirmDialogOpen] = useState(false)
  const [selectedCouponToExchange, setSelectedCouponToExchange] = useState<Coupon | null>(null)
  const [isCouponExchangeSuccessDialogOpen, setIsCouponExchangeSuccessDialogOpen] = useState(false)
  const [exchangedCouponName, setExchangedCouponName] = useState("")

  // オンラインアイテム交換用State
  const [isOnlineItemExchangeConfirmDialogOpen, setIsOnlineItemExchangeConfirmDialogOpen] = useState(false)
  const [selectedOnlineItemToExchange, setSelectedOnlineItemToExchange] = useState<OnlineItem | null>(null)
  const [isOnlineItemExchangeSuccessDialogOpen, setIsOnlineItemExchangeSuccessDialogOpen] = useState(false)
  const [exchangedOnlineItemName, setExchangedOnlineItemName] = useState("")

  // 抽選参加用State
  const [isLotteryParticipateConfirmDialogOpen, setIsLotteryParticipateConfirmDialogOpen] = useState(false)
  const [selectedLotteryProductToParticipate, setSelectedLotteryProductToParticipate] = useState<LotteryProduct | null>(
    null,
  )
  const [isLotteryParticipateSuccessDialogOpen, setIsLotteryParticipateSuccessDialogOpen] = useState(false)
  const [participatedLotteryProductName, setParticipatedLotteryProductName] = useState("")

  useEffect(() => {
    const fetchData = async () => {
      try {
        // モックユーザーポイントの取得
        const pointsRes = await fetch("/api/user/points")
        if (pointsRes.ok) {
          const pointsData = await pointsRes.json()
          setCurrentPoints(pointsData.currentPoints)
        }

        // 利用可能なクーポンの取得
        const availableCouponsRes = await fetch("/api/coupons")
        if (!availableCouponsRes.ok) throw new Error("利用可能なクーポンの取得に失敗しました。")
        const availableCouponsData: Coupon[] = await availableCouponsRes.json()
        setAvailableCoupons(availableCouponsData)

        // オンラインアイテムの取得
        const onlineItemsRes = await fetch("/api/exchange/online-items")
        if (!onlineItemsRes.ok) throw new Error("オンラインアイテムの取得に失敗しました。")
        const onlineItemsData: OnlineItem[] = await onlineItemsRes.json()
        setOnlineItems(onlineItemsData)

        // 抽選商品の取得
        const lotteryProductsRes = await fetch("/api/exchange/lottery")
        if (!lotteryProductsRes.ok) throw new Error("抽選商品の取得に失敗しました。")
        const lotteryProductsData: LotteryProduct[] = await lotteryProductsRes.json()
        setLotteryProducts(lotteryProductsData)

        // マイクーポンの取得
        const myRes = await fetch("/api/coupons/my?userId=mock-user-id") // 実際は認証済みのユーザーID
        if (!myRes.ok) throw new Error("マイクーポンの取得に失敗しました。")
        const myData: UserCoupon[] = await myRes.json()
        setMyCoupons(myData)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [])

  // --- クーポン交換ロジック ---
  const handleCouponExchangeClick = (coupon: Coupon) => {
    setSelectedCouponToExchange(coupon)
    setIsCouponExchangeConfirmDialogOpen(true)
  }

  const handleConfirmCouponExchange = async () => {
    if (!selectedCouponToExchange) return

    setIsCouponExchangeConfirmDialogOpen(false)
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/coupons", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          couponId: selectedCouponToExchange.id,
          userId: "mock-user-id", // 実際は認証済みのユーザーID
          pointsUsed: selectedCouponToExchange.requiredPoints,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "クーポン交換に失敗しました。")
      }

      setCurrentPoints((prev) => prev - selectedCouponToExchange.requiredPoints)
      setExchangedCouponName(selectedCouponToExchange.name)
      setIsCouponExchangeSuccessDialogOpen(true)

      // マイクーポンリストを再取得
      const myRes = await fetch("/api/coupons/my?userId=mock-user-id")
      if (myRes.ok) {
        const myData: UserCoupon[] = await myRes.json()
        setMyCoupons(myData)
      }
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
      setSelectedCouponToExchange(null)
    }
  }

  const handleRedeemCoupon = async (userCouponId: string, couponName: string) => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/coupons/my", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userCouponId, userId: "mock-user-id" }), // 実際は認証済みのユーザーID
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "クーポン利用に失敗しました。")
      }

      alert(`クーポン「${couponName}」を利用しました！`)
      // マイクーポンリストを再取得
      const myRes = await fetch("/api/coupons/my?userId=mock-user-id")
      if (myRes.ok) {
        const myData: UserCoupon[] = await myRes.json()
        setMyCoupons(myData)
      }
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  // --- オンラインアイテム交換ロジック ---
  const handleOnlineItemExchangeClick = (item: OnlineItem) => {
    setSelectedOnlineItemToExchange(item)
    setIsOnlineItemExchangeConfirmDialogOpen(true)
  }

  const handleConfirmOnlineItemExchange = async () => {
    if (!selectedOnlineItemToExchange) return

    setIsOnlineItemExchangeConfirmDialogOpen(false)
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/exchange/online-items", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          itemId: selectedOnlineItemToExchange.id,
          userId: "mock-user-id",
          pointsUsed: selectedOnlineItemToExchange.requiredPoints,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "オンラインアイテム交換に失敗しました。")
      }

      setCurrentPoints((prev) => prev - selectedOnlineItemToExchange.requiredPoints)
      setExchangedOnlineItemName(selectedOnlineItemToExchange.name)
      setIsOnlineItemExchangeSuccessDialogOpen(true)
      // 実際には、ここでユーザーにアイテムのダウンロードリンクなどを提供する
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
      setSelectedOnlineItemToExchange(null)
    }
  }

  // --- 抽選参加ロジック ---
  const handleLotteryParticipateClick = (product: LotteryProduct) => {
    setSelectedLotteryProductToParticipate(product)
    setIsLotteryParticipateConfirmDialogOpen(true)
  }

  const handleConfirmLotteryParticipate = async () => {
    if (!selectedLotteryProductToParticipate) return

    setIsLotteryParticipateConfirmDialogOpen(false)
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/exchange/lottery", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId: selectedLotteryProductToParticipate.id,
          userId: "mock-user-id",
          pointsUsed: selectedLotteryProductToParticipate.requiredPoints,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "抽選参加に失敗しました。")
      }

      setCurrentPoints((prev) => prev - selectedLotteryProductToParticipate.requiredPoints)
      setParticipatedLotteryProductName(selectedLotteryProductToParticipate.name)
      setIsLotteryParticipateSuccessDialogOpen(true)
      // 実際には、抽選参加履歴をユーザーに表示する
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
      setSelectedLotteryProductToParticipate(null)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center flex-1 p-4 bg-gray-50 dark:bg-gray-950">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-gray-600 dark:text-gray-400">情報を読み込み中...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center flex-1 p-4 bg-gray-50 dark:bg-gray-950">
        <p className="text-red-500">{error}</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center flex-1 p-4 md:p-8 bg-gray-50 dark:bg-gray-950">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-gray-200">ポイント交換</h1>
      <p className="text-md text-center text-gray-600 dark:text-gray-400 mb-8 max-w-xl">
        貯めたポイントでお得なクーポン、オンラインアイテム、または抽選に参加しましょう！
      </p>

      <Card className="w-full max-w-2xl mb-8 shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">現在の保有ポイント</CardTitle>
          <Gift className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-5xl font-bold text-primary">{currentPoints} pt</div>
          <p className="text-xs text-muted-foreground mt-1">ポイントを貯めて、さらに多くのアイテムと交換しましょう。</p>
        </CardContent>
      </Card>

      <Tabs defaultValue="coupons" className="w-full max-w-5xl">
        <TabsList className="grid w-full grid-cols-3">
          {" "}
          <TabsTrigger value="coupons">クーポン</TabsTrigger>
          <TabsTrigger value="online-items">オンラインアイテム</TabsTrigger>
          <TabsTrigger value="lottery">抽選</TabsTrigger>
        </TabsList>

        {/* クーポンタブの内容 */}
        <TabsContent value="coupons" className="mt-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">交換可能なクーポン</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableCoupons.length === 0 ? (
              <p className="col-span-full text-center text-gray-600 dark:text-gray-400">
                現在、交換可能なクーポンはありません。
              </p>
            ) : (
              availableCoupons.map((coupon) => (
                <Card key={coupon.id} className="flex flex-col shadow-md">
                  <CardHeader>
                    <CardTitle className="text-lg">{coupon.name}</CardTitle>
                    <CardDescription>{coupon.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 text-sm text-gray-700 dark:text-gray-300">
                    <p>
                      <span className="font-semibold">必要ポイント:</span>{" "}
                      <span className="text-primary font-bold">{coupon.requiredPoints} pt</span>
                    </p>
                    <p>
                      <span className="font-semibold">有効期限:</span> {coupon.expiryDate}
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground">利用条件: {coupon.usageConditions}</p>
                  </CardContent>
                  <CardFooter>
                    <Button
                      onClick={() => handleCouponExchangeClick(coupon)}
                      disabled={currentPoints < coupon.requiredPoints || isLoading}
                      className="w-full"
                    >
                      {currentPoints < coupon.requiredPoints ? "ポイント不足" : "交換する"}
                    </Button>
                  </CardFooter>
                </Card>
              ))
            )}
          </div>

          <h2 className="text-2xl font-bold mt-10 mb-4 text-gray-800 dark:text-gray-200">マイクーポン</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myCoupons.length === 0 ? (
              <p className="col-span-full text-center text-gray-600 dark:text-gray-400">
                現在、保有しているクーポンはありません。
              </p>
            ) : (
              myCoupons.map((coupon) => (
                <Card key={coupon.id} className="flex flex-col shadow-md">
                  <CardHeader>
                    <CardTitle className="text-lg">{coupon.name}</CardTitle>
                    <CardDescription>
                      クーポンコード: <span className="font-mono text-primary">{coupon.code}</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 text-sm text-gray-700 dark:text-gray-300">
                    <p>
                      <span className="font-semibold">有効期限:</span> {coupon.expiryDate}
                    </p>
                    <p>
                      <span className="font-semibold">ステータス:</span>{" "}
                      <span
                        className={`font-bold ${
                          coupon.status === "active"
                            ? "text-green-600"
                            : coupon.status === "used"
                              ? "text-gray-500"
                              : "text-red-600"
                        }`}
                      >
                        {coupon.status === "active" ? "利用可能" : coupon.status === "used" ? "利用済み" : "期限切れ"}
                      </span>
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground">利用条件: {coupon.usageConditions}</p>
                  </CardContent>
                  <CardFooter>
                    <Button
                      onClick={() => handleRedeemCoupon(coupon.id, coupon.name)}
                      disabled={coupon.status !== "active" || isLoading}
                      className="w-full"
                    >
                      {coupon.status === "active" ? "利用する" : "利用できません"}
                    </Button>
                  </CardFooter>
                </Card>
              ))
            )}
          </div>
        </TabsContent>

        {/* オンラインアイテムタブの内容 */}
        <TabsContent value="online-items" className="mt-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">オンラインアイテム交換</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {onlineItems.length === 0 ? (
              <p className="col-span-full text-center text-gray-600 dark:text-gray-400">
                現在、交換可能なオンラインアイテムはありません。
              </p>
            ) : (
              onlineItems.map((item) => (
                <Card key={item.id} className="flex flex-col shadow-md">
                  <CardHeader className="flex flex-col items-center text-center">
                    <Image
                      src={item.imageUrl || "/placeholder.svg"}
                      alt={item.name}
                      width={150}
                      height={150}
                      className="rounded-md object-cover mb-2"
                    />
                    <CardTitle className="text-lg">{item.name}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 text-sm text-gray-700 dark:text-gray-300">
                    <p className="text-center">
                      <span className="font-semibold">必要ポイント:</span>{" "}
                      <span className="text-primary font-bold">{item.requiredPoints} pt</span>
                    </p>
                  </CardContent>
                  <CardFooter>
                    <Button
                      onClick={() => handleOnlineItemExchangeClick(item)}
                      disabled={currentPoints < item.requiredPoints || isLoading}
                      className="w-full"
                    >
                      {currentPoints < item.requiredPoints ? "ポイント不足" : "交換する"}
                    </Button>
                  </CardFooter>
                </Card>
              ))
            )}
          </div>
        </TabsContent>

        {/* 抽選タブの内容 */}
        <TabsContent value="lottery" className="mt-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">商品の抽選</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lotteryProducts.length === 0 ? (
              <p className="col-span-full text-center text-gray-600 dark:text-gray-400">
                現在、参加可能な抽選はありません。
              </p>
            ) : (
              lotteryProducts.map((product) => (
                <Card key={product.id} className="flex flex-col shadow-md">
                  <CardHeader className="flex flex-col items-center text-center">
                    <Image
                      src={product.imageUrl || "/placeholder.svg"}
                      alt={product.name}
                      width={150}
                      height={150}
                      className="rounded-md object-cover mb-2"
                    />
                    <CardTitle className="text-lg">{product.name}</CardTitle>
                    <CardDescription>{product.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 text-sm text-gray-700 dark:text-gray-300">
                    <p className="text-center">
                      <span className="font-semibold">必要ポイント:</span>{" "}
                      <span className="text-primary font-bold">{product.requiredPoints} pt</span>
                    </p>
                    <p className="text-center mt-1">
                      <span className="font-semibold">抽選日:</span> {product.drawDate}
                    </p>
                  </CardContent>
                  <CardFooter>
                    <Button
                      onClick={() => handleLotteryParticipateClick(product)}
                      disabled={currentPoints < product.requiredPoints || isLoading}
                      className="w-full"
                    >
                      {currentPoints < product.requiredPoints ? "ポイント不足" : "抽選に参加する"}
                    </Button>
                  </CardFooter>
                </Card>
              ))
            )}
          </div>
        </TabsContent>
      </Tabs>

      {/* クーポン交換確認ダイアログ */}
      {selectedCouponToExchange && (
        <AlertDialog open={isCouponExchangeConfirmDialogOpen} onOpenChange={setIsCouponExchangeConfirmDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>クーポン交換の確認</AlertDialogTitle>
              <AlertDialogDescription>
                「{selectedCouponToExchange.name}」を
                <span className="font-semibold text-primary"> {selectedCouponToExchange.requiredPoints} ポイント</span>{" "}
                で交換しますか？
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => setIsCouponExchangeConfirmDialogOpen(false)}>
                キャンセル
              </AlertDialogCancel>
              <AlertDialogAction onClick={handleConfirmCouponExchange}>交換する</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}

      {/* クーポン交換成功ダイアログ */}
      <AlertDialog open={isCouponExchangeSuccessDialogOpen} onOpenChange={setIsCouponExchangeSuccessDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader className="flex flex-col items-center text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
            <AlertDialogTitle className="text-2xl font-bold">交換完了！</AlertDialogTitle>
            <AlertDialogDescription>
              「{exchangedCouponName}」を獲得しました！マイクーポンから確認できます。
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex justify-center">
            <AlertDialogAction onClick={() => setIsCouponExchangeSuccessDialogOpen(false)}>閉じる</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* オンラインアイテム交換確認ダイアログ */}
      {selectedOnlineItemToExchange && (
        <AlertDialog
          open={isOnlineItemExchangeConfirmDialogOpen}
          onOpenChange={setIsOnlineItemExchangeConfirmDialogOpen}
        >
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>オンラインアイテム交換の確認</AlertDialogTitle>
              <AlertDialogDescription>
                「{selectedOnlineItemToExchange.name}」を
                <span className="font-semibold text-primary">
                  {" "}
                  {selectedOnlineItemToExchange.requiredPoints} ポイント
                </span>{" "}
                で交換しますか？
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => setIsOnlineItemExchangeConfirmDialogOpen(false)}>
                キャンセル
              </AlertDialogCancel>
              <AlertDialogAction onClick={handleConfirmOnlineItemExchange}>交換する</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}

      {/* オンラインアイテム交換成功ダイアログ */}
      <AlertDialog open={isOnlineItemExchangeSuccessDialogOpen} onOpenChange={setIsOnlineItemExchangeSuccessDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader className="flex flex-col items-center text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
            <AlertDialogTitle className="text-2xl font-bold">交換完了！</AlertDialogTitle>
            <AlertDialogDescription>
              「{exchangedOnlineItemName}」を獲得しました！
              <br />
              （実際にはダウンロードリンクなどが提供されます）
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex justify-center">
            <AlertDialogAction onClick={() => setIsOnlineItemExchangeSuccessDialogOpen(false)}>
              閉じる
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* 抽選参加確認ダイアログ */}
      {selectedLotteryProductToParticipate && (
        <AlertDialog
          open={isLotteryParticipateConfirmDialogOpen}
          onOpenChange={setIsLotteryParticipateConfirmDialogOpen}
        >
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>抽選参加の確認</AlertDialogTitle>
              <AlertDialogDescription>
                「{selectedLotteryProductToParticipate.name}」の抽選に
                <span className="font-semibold text-primary">
                  {" "}
                  {selectedLotteryProductToParticipate.requiredPoints} ポイント
                </span>{" "}
                で参加しますか？
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => setIsLotteryParticipateConfirmDialogOpen(false)}>
                キャンセル
              </AlertDialogCancel>
              <AlertDialogAction onClick={handleConfirmLotteryParticipate}>参加する</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}

      {/* 抽選参加成功ダイアログ */}
      <AlertDialog open={isLotteryParticipateSuccessDialogOpen} onOpenChange={setIsLotteryParticipateSuccessDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader className="flex flex-col items-center text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
            <AlertDialogTitle className="text-2xl font-bold">抽選参加完了！</AlertDialogTitle>
            <AlertDialogDescription>
              「{participatedLotteryProductName}」の抽選に参加しました！
              <br />
              抽選結果は後日お知らせします。
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex justify-center">
            <AlertDialogAction onClick={() => setIsLotteryParticipateSuccessDialogOpen(false)}>
              閉じる
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

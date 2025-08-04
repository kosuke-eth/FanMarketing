import Link from "next/link"
import { Card, CardDescription, CardTitle } from "@/components/ui/card"
import { ReceiptText, Award, Lightbulb, Video, Gift } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center flex-1 p-4 md:p-8 bg-gray-50 dark:bg-gray-950">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-800 dark:text-gray-200">
        ファンマーケティングアプリ
      </h1>
      <p className="text-lg text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl">
        いつものお買い物が、クイズや動画視聴といった楽しい体験を通じてお得なクーポンに変わる！
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
        <Link href="/receipt" className="group">
          <Card className="h-full flex flex-col items-center text-center p-6 transition-all hover:shadow-lg hover:border-primary">
            <ReceiptText className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <CardTitle className="text-xl font-semibold mb-2">レシート読み取り</CardTitle>
            <CardDescription className="text-gray-500 dark:text-gray-400">
              購入レシートをアップロードしてポイントを獲得
            </CardDescription>
          </Card>
        </Link>

        <Link href="/points" className="group">
          <Card className="h-full flex flex-col items-center text-center p-6 transition-all hover:shadow-lg hover:border-primary">
            <Award className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <CardTitle className="text-xl font-semibold mb-2">ポイントを貯める</CardTitle>
            <CardDescription className="text-gray-500 dark:text-gray-400">
              現在のポイント数と獲得履歴を確認
            </CardDescription>
          </Card>
        </Link>

        <Link href="/quiz" className="group">
          <Card className="h-full flex flex-col items-center text-center p-6 transition-all hover:shadow-lg hover:border-primary">
            <Lightbulb className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <CardTitle className="text-xl font-semibold mb-2">クイズに挑戦</CardTitle>
            <CardDescription className="text-gray-500 dark:text-gray-400">
              ブランド知識を深めてポイントゲット
            </CardDescription>
          </Card>
        </Link>

        <Link href="/video" className="group">
          <Card className="h-full flex flex-col items-center text-center p-6 transition-all hover:shadow-lg hover:border-primary">
            <Video className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <CardTitle className="text-xl font-semibold mb-2">動画を視聴</CardTitle>
            <CardDescription className="text-gray-500 dark:text-gray-400">
              商品の魅力を動画で体験してポイント獲得
            </CardDescription>
          </Card>
        </Link>

        <Link href="/coupons" className="group">
          <Card className="h-full flex flex-col items-center text-center p-6 transition-all hover:shadow-lg hover:border-primary">
            <Gift className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <CardTitle className="text-xl font-semibold mb-2">ポイント交換</CardTitle>
            <CardDescription className="text-gray-500 dark:text-gray-400">
              貯めたポイントでお得なアイテムや抽選に参加
            </CardDescription>
          </Card>
        </Link>
      </div>
    </div>
  )
}

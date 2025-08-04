import ReceiptUploader from "@/components/receipt-uploader"

export default function ReceiptPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] p-4 md:p-8 bg-gray-50">
      <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">レシート読み取り</h1>
      <p className="text-md text-center text-gray-600 mb-8 max-w-xl">
        対象商品を購入したレシートを撮影・アップロードしてください。
        <br />
        読み取り後、内容を確認してポイントを獲得できます。
      </p>
      <ReceiptUploader />
    </div>
  )
}

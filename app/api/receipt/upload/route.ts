import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const receiptImage = formData.get("receiptImage") as File | null

    if (!receiptImage) {
      return NextResponse.json({ error: "レシート画像がありません。" }, { status: 400 })
    }

    // In a real application, you would send this image to an OCR service
    // like Google Cloud Vision AI or Amazon Textract.
    // For this example, we'll simulate a successful OCR response.
    console.log(`Received image: ${receiptImage.name}, size: ${receiptImage.size} bytes`)

    // Simulate OCR processing time
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Mock OCR result based on common receipt data
    const mockOcrResult = {
      storeName: "サンプルストア新宿店",
      purchaseDate: new Date().toISOString().split("T")[0], // YYYY-MM-DD
      items: [
        { name: "ブランドTシャツ", price: 3500, quantity: 1 },
        { name: "限定マグカップ", price: 1200, quantity: 2 },
        { name: "エコバッグ", price: 800, quantity: 1 },
      ],
      totalAmount: 6700,
    }

    return NextResponse.json(mockOcrResult, { status: 200 })
  } catch (error) {
    console.error("Error processing receipt upload:", error)
    return NextResponse.json({ error: "サーバーエラーが発生しました。" }, { status: 500 })
  }
}

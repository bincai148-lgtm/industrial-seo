import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, message, product } = body

    if (!name || !email) {
      return NextResponse.json({ error: "Name and email are required" }, { status: 400 })
    }

    // Format email body
    const subject = encodeURIComponent(`Quote Request: ${product || "Ice Machine"}`)
    const bodyText = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nProduct: ${product || "N/A"}\n\nMessage:\n${message}`
    )

    // Send via mailto fallback (open in email client)
    // In production, configure a real email sending service here
    const mailtoUrl = `mailto:sales@icesnow.cn?subject=${subject}&body=${bodyText}`

    return NextResponse.json({
      success: true,
      message: "Quote request received",
      mailtoUrl,
    })
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  }
}

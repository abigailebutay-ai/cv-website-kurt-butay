import { NextResponse } from "next/server"

interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

export async function POST(request: Request) {
  try {
    const data: ContactFormData = await request.json()

    // Validate required fields
    if (!data.name || !data.email || !data.subject || !data.message) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(data.email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      )
    }

    // In a real application, you would:
    // 1. Send an email using a service like Resend, SendGrid, or Nodemailer
    // 2. Store the message in a database
    // 3. Send a notification to Slack/Discord
    
    // For now, we'll just log the message and return success
    console.log("Contact form submission:", {
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
      timestamp: new Date().toISOString(),
    })

    // Simulate a slight delay for better UX
    await new Promise((resolve) => setTimeout(resolve, 500))

    return NextResponse.json(
      { message: "Message sent successfully" },
      { status: 200 }
    )
  } catch {
    console.error("Error processing contact form:")
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    )
  }
}

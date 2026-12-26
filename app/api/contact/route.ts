import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null)
    if (!body || typeof body !== "object") {
      return new NextResponse("Invalid request body", { status: 400 })
    }
    const { name, email, phone, company, subject, message } = body

    // Validate required fields
    if (!name || !email || !message) {
      return new NextResponse("Missing required fields", { status: 400 })
    }

    // Store in Supabase
    const { error } = await supabase
      .from('contact_submissions')
      .insert([
        {
          name,
          email,
          phone: phone || null,
          company: company || null,
          subject: subject || null,
          message,
          status: 'unread',
          created_at: new Date().toISOString()
        }
      ])

    if (error) {
      // error.details is left out because it can contain the submitted message
      console.error("[CONTACT_POST]", error.code, error.message, error.hint)
      return new NextResponse("Failed to submit contact form", { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[CONTACT_POST]", error)
    return new NextResponse("Failed to submit contact form", { status: 500 })
  }
} 
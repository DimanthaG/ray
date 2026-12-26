import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "../../auth/auth-options"
import { createAdminClient } from "@/lib/supabase"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const session = await getServerSession(authOptions)

    if (!session) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const supabase = createAdminClient()
    const { data: submissions, error } = await supabase
      .from("contact_submissions")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching contact submissions:", error)
      return new NextResponse("Internal Server Error", { status: 500 })
    }

    return NextResponse.json(submissions)
  } catch (error) {
    console.error("Error in contact submissions route:", error)
    return new NextResponse("Internal Server Error", { status: 500 })
  }
}

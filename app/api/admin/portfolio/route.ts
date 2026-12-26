import { NextResponse } from "next/server"
import { revalidatePath } from "next/cache"
import { getServerSession } from "next-auth"
import { authOptions } from "../../auth/auth-options"
import { createAdminClient, supabase } from "@/lib/supabase"

// The admin list must always be fresh: no route caching and no cached Supabase fetches.
export const dynamic = "force-dynamic"
export const fetchCache = "force-no-store"

export async function GET() {
  try {
    const { data: portfolio, error } = await supabase
      .from('portfolio')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching portfolio:', error)
      throw error
    }

    return NextResponse.json(portfolio)
  } catch (error) {
    console.error("[PORTFOLIO_GET]", error)
    return new NextResponse("Internal Error", { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const body = await req.json()
    const { title, description, imageUrl, category, image_url } = body

    const finalImageUrl = image_url || imageUrl

    if (!title?.trim() || !finalImageUrl?.trim()) {
      return new NextResponse("Missing required fields", { status: 400 })
    }

    const descriptionStr =
      typeof description === "string" ? description : ""
    const categoryStr = typeof category === "string" ? category : ""

    const { data: item, error } = await createAdminClient()
      .from("portfolio")
      .insert({
        title: title.trim(),
        description: descriptionStr,
        image_url: finalImageUrl.trim(),
        category: categoryStr,
      })
      .select()
      .single()

    if (error) {
      console.error('Error creating portfolio item:', error)
      throw error
    }

    revalidatePath("/portfolio")
    return NextResponse.json(item)
  } catch (error) {
    console.error("[PORTFOLIO_POST]", error)
    return new NextResponse(
      error instanceof Error ? error.message : "Failed to create portfolio item",
      { status: 500 }
    )
  }
}

export async function DELETE(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const id = searchParams.get("id")

    if (!id) {
      return new NextResponse("Missing portfolio item ID", { status: 400 })
    }

    const { error } = await createAdminClient()
      .from('portfolio')
      .delete()
      .eq('id', parseInt(id))

    if (error) {
      console.error('Error deleting portfolio item:', error)
      throw error
    }

    revalidatePath("/portfolio")
    return NextResponse.json({ message: "Portfolio item deleted successfully" })
  } catch (error) {
    console.error("[PORTFOLIO_DELETE]", error)
    return new NextResponse("Internal Error", { status: 500 })
  }
} 
import "server-only"
import { supabase, type Portfolio } from "@/lib/supabase"

export async function getPortfolioItems(): Promise<Portfolio[]> {
  const { data, error } = await supabase
    .from("portfolio")
    .select("id, title, description, image_url, category, created_at")
    .order("created_at", { ascending: false })

  if (error) throw new Error(`Failed to load portfolio items: ${error.message}`)

  return data
}

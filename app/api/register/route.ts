import { randomInt } from "crypto"
import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

// Function to generate a unique entry code
function generateEntryCode(): string {
  const pick = (chars: string, length: number) =>
    Array.from({ length }, () => chars[randomInt(chars.length)]).join("")
  return `GEM${pick("0123456789", 6)}${pick("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ", 4)}`
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null)
    if (!body || typeof body !== "object") {
      return new NextResponse("Invalid request body", { status: 400 })
    }
    
    const {
      firstName,
      lastName,
      company,
      division,
      jobTitle,
      nationality,
      country,
      address,
      countryCode,
      phoneNumber,
      businessType,
    } = body

    // Validate required fields
    if (!firstName || !lastName || !company || !nationality || !country || 
        !address || !countryCode || !phoneNumber || !businessType) {
      return new NextResponse("Missing required fields", { status: 400 })
    }

    // Generate unique entry code
    let entryCode = generateEntryCode()

    // Store in Supabase
    const insertRegistration = () => supabase
      .from('exhibition_registrations')
      .insert([
        {
          first_name: firstName,
          last_name: lastName,
          company,
          division: division || null,
          job_title: jobTitle || null,
          nationality,
          country,
          address,
          country_code: countryCode,
          phone_number: phoneNumber,
          business_type: businessType,
          entry_code: entryCode,
          status: 'registered'
        }
      ])

    let { error } = await insertRegistration()

    // 23505 = unique violation: the entry code is already taken, so retry once with a new one
    if (error?.code === "23505") {
      entryCode = generateEntryCode()
      ;({ error } = await insertRegistration())
    }

    if (error) {
      // error.details is left out because it can contain the submitted row
      console.error("[REGISTER_POST]", error.code, error.message, error.hint)
      return new NextResponse("Failed to submit registration", { status: 500 })
    }

    return NextResponse.json({
      success: true,
      entryCode,
      message: "Registration successful! Please save your entry code for exhibition access."
    })
  } catch (error) {
    console.error("[REGISTER_POST]", error)
    return new NextResponse("Failed to submit registration", { status: 500 })
  }
}


import { randomInt } from "crypto"
import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

// Function to generate a unique entry code for Trade Expo
function generateTradeExpoEntryCode(): string {
  const pick = (chars: string, length: number) =>
    Array.from({ length }, () => chars[randomInt(chars.length)]).join("")
  return `TRADE${pick("0123456789", 6)}${pick("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ", 4)}`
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
      email,
      businessType,
      companySize,
      yearsInBusiness,
      productsServices,
      targetMarkets,
      exhibitionGoals,
      eventType
    } = body

    // Validate required fields
    if (!firstName || !lastName || !company || !nationality || !country || 
        !address || !countryCode || !phoneNumber || !businessType || 
        !companySize || yearsInBusiness === undefined || yearsInBusiness === null || 
        yearsInBusiness === "" || !productsServices || !exhibitionGoals) {
      return new NextResponse("Missing required fields", { status: 400 })
    }

    // 0 is a valid answer; anything that is not a whole number that fits the INTEGER column is not
    const years = typeof yearsInBusiness === "string" && /^\d+$/.test(yearsInBusiness.trim())
      ? Number(yearsInBusiness)
      : yearsInBusiness
    if (!Number.isInteger(years) || years < 0 || years > 2147483647) {
      return new NextResponse("Years in business must be a whole number", { status: 400 })
    }

    // Generate unique entry code
    let entryCode = generateTradeExpoEntryCode()

    // Store in Supabase - using the separate trade_expo_registrations table
    const insertRegistration = () => supabase
      .from('trade_expo_registrations')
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
          email: email || null,
          business_type: businessType,
          company_size: companySize,
          years_in_business: years,
          products_services: productsServices,
          target_markets: targetMarkets || null,
          exhibition_goals: exhibitionGoals,
          entry_code: entryCode,
          status: 'registered'
        }
      ])

    let { error } = await insertRegistration()

    // 23505 = unique violation: the entry code is already taken, so retry once with a new one
    if (error?.code === "23505") {
      entryCode = generateTradeExpoEntryCode()
      ;({ error } = await insertRegistration())
    }

    if (error) {
      // error.details is left out because it can contain the submitted row
      console.error("[TRADE_EXPO_REGISTER_POST]", error.code, error.message, error.hint)
      return new NextResponse("Failed to submit registration", { status: 500 })
    }

    return NextResponse.json({
      success: true,
      entryCode,
      message: "Registration successful! Please save your entry code for Trade Expo access."
    })
  } catch (error) {
    console.error("[TRADE_EXPO_REGISTER_POST]", error)
    return new NextResponse("Failed to submit registration", { status: 500 })
  }
}

import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "../../auth/auth-options"
import { v2 as cloudinary, type UploadApiOptions, type UploadApiResponse } from "cloudinary"

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
})

// Same 5MB limit the admin agents page enforces
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif", "image/heic", "image/heif"]
const MAX_FILE_SIZE = 5 * 1024 * 1024

function uploadBuffer(buffer: Buffer, options: UploadApiOptions) {
  return new Promise<UploadApiResponse>((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(options, (error, result) => {
        if (error || !result) return reject(error || new Error("Upload failed"))
        resolve(result)
      })
      .end(buffer)
  })
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const data = await req.formData().catch(() => null)
    const file = data?.get('file') as File | null | undefined

    if (!file) {
      return new NextResponse("No file provided", { status: 400 })
    }
    if (typeof file === "string" || !ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json({ error: "Unsupported file type" }, { status: 415 })
    }
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: "Image size must be less than 5MB" }, { status: 413 })
    }

    const buffer = Buffer.from(await file.arrayBuffer())

    // Upload to Cloudinary in 'agents' folder
    const result = await uploadBuffer(buffer, {
      folder: 'agents',
      resource_type: 'image',
      transformation: [
        { width: 800, height: 800, crop: 'limit' },
        { quality: 'auto' },
        { fetch_format: 'auto' }
      ]
    })

    return NextResponse.json({
      image_url: result.secure_url,
      public_id: result.public_id,
    })
  } catch (error: any) {
    console.error("[UPLOAD_AGENT_IMAGE]", error)
    return NextResponse.json(
      { error: error?.message || "Failed to upload image" },
      { status: 500 }
    )
  }
}


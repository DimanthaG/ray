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

// The admin portfolio page only offers images (accept="image/*")
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif", "image/heic", "image/heif"]
const MAX_FILE_SIZE = 10 * 1024 * 1024
const MAX_FILES = 50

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
    const files = (data?.getAll('files') ?? []) as File[]

    if (!files.length) {
      return new NextResponse("No files provided", { status: 400 })
    }

    if (files.length > MAX_FILES) {
      return new NextResponse(`Too many files (max ${MAX_FILES})`, { status: 400 })
    }

    // Validate every file before uploading any of them
    for (const file of files) {
      if (typeof file === "string" || !ALLOWED_TYPES.includes(file.type)) {
        return new NextResponse("Unsupported file type", { status: 415 })
      }
      if (file.size > MAX_FILE_SIZE) {
        return new NextResponse(`${file.name} is larger than 10MB`, { status: 413 })
      }
    }

    const uploadedFiles = await Promise.all(
      files.map(async (file) => {
        try {
          const buffer = Buffer.from(await file.arrayBuffer())
          const result = await uploadBuffer(buffer, {
            folder: 'portfolio',
            resource_type: 'image',
          })

          return {
            title: file.name.split(".")[0],
            description: "",
            image_url: result.secure_url,
            category: "",
          }
        } catch (error) {
          console.error(`Error processing file ${file.name}:`, error)
          throw error
        }
      })
    )

    return NextResponse.json(uploadedFiles)
  } catch (error) {
    console.error('[UPLOAD_ERROR]', error)
    return new NextResponse(
      error instanceof Error ? error.message : "Upload failed",
      { status: 500 }
    )
  }
}

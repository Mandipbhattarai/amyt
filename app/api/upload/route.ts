import { NextResponse } from "next/server"
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3"
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"

export async function POST(req: Request) {
  try {
    const { fileName, contentType } = await req.json()

    if (
      !process.env.AWS_ACCESS_KEY_ID ||
      !process.env.AWS_SECRET_ACCESS_KEY ||
      !process.env.AWS_REGION ||
      !process.env.S3_BUCKET_NAME
    ) {
      return NextResponse.json(
        {
          error:
            "Missing AWS environment variables. Set AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_REGION, S3_BUCKET_NAME.",
        },
        { status: 500 },
      )
    }

    const region = process.env.AWS_REGION!
    const bucket = process.env.S3_BUCKET_NAME!

    const safeName = String(fileName || "file")
      .replace(/\s+/g, "-")
      .replace(/[^a-zA-Z0-9.\-_]/g, "")
      .toLowerCase()

    const key = `uploads/${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safeName}`

    const s3 = new S3Client({
      region,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
      },
    })

    const command = new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      ContentType: contentType || "application/octet-stream",
      // No ACL to avoid ACL bugs
    })

    const url = await getSignedUrl(s3, command, { expiresIn: 60 })
    const s3Url = `https://${bucket}.s3.${region}.amazonaws.com/${key}`

    return NextResponse.json({ key, url, s3Url })
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Failed to sign URL" }, { status: 500 })
  }
}

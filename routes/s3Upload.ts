import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3'

const BUCKET_NAME = 'juice-shop-product-images'
const REGION = 'us-east-1'

// Credentials loaded from environment variables (do not hardcode secrets)
const s3Client = new S3Client({
  region: REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || ''
  }
})

export async function uploadProductImage (fileBuffer: Buffer, fileName: string) {
  const command = new PutObjectCommand({
    Bucket: BUCKET_NAME,
    Key: fileName,
    Body: fileBuffer
  })

  await s3Client.send(command)
  return getProductImageUrl(fileName)
}

export function getProductImageUrl (fileName: string): string {
  return `https://${BUCKET_NAME}.s3.${REGION}.amazonaws.com/${encodeURIComponent(fileName)}`
}

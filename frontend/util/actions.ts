'use server'

import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3'
import { Resend } from 'resend'

import { mutate } from '@/graphql/client'
import { CONTACT_MUTATION } from '@/graphql/mutations'

export const sendEmail = async (
  type: string,
  content: string,
  to: string[],
) => {
  const resend = new Resend(process.env.RESEND_KEY)

  const res = await resend.emails.send({
    from: `Radar da Gestão <${process.env.SENDER_EMAIL}>`,
    to: to,
    subject: `Novo contato Radar da Gestão: Tipo ${type}`,
    html: content,
  })

  if (res.error) {
    throw res.error
  }
}

export const postContact = <T extends object>(data: T) => {
  return mutate(CONTACT_MUTATION, { data })
}

export const uploadFile = async (base64 = '') => {
  const type = base64.split(';')[0]?.split(':')[1]
  const ext = type?.split('/')[1]
  const base64Data = Buffer.from(
    base64.replace(/^data:\w+\/\w+;base64,/, ''),
    'base64',
  )
  const filename = `${Date.now()}.${ext}`

  const client = new S3Client({
    region: process.env.AWS_REGION,
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
      secretAccessKey: process.env.AWS_ACCESS_SECRET || '',
    },
  })

  const command = new PutObjectCommand({
    Bucket: process.env.AWS_BUCKET,
    Key: `site-uploads/${filename}`,
    Body: base64Data,
    ACL: 'public-read',
    ContentEncoding: 'base64',
    ContentType: type,
  })

  await client.send(command)

  return `https://${process.env.CDN_URL}/site-uploads/${filename}`
}

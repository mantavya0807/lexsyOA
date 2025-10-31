import { NextRequest, NextResponse } from 'next/server'
import { Document, Packer, Paragraph, TextRun } from 'docx'

export const runtime = 'nodejs'
export const maxDuration = 30

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { originalText, placeholders } = body

    if (!originalText || !placeholders) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Replace placeholders in the text
    let filledText = originalText
    for (const [placeholder, value] of Object.entries(placeholders)) {
      const regex = new RegExp(`\\[${placeholder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\]`, 'g')
      filledText = filledText.replace(regex, String(value))
    }

    // Split text into paragraphs
    const paragraphs = filledText
      .split('\n')
      .filter((line: string) => line.trim().length > 0)
      .map(
        (line: string) =>
          new Paragraph({
            children: [
              new TextRun({
                text: line.trim(),
                font: 'Calibri',
                size: 22, // 11pt
              }),
            ],
            spacing: {
              after: 200, // 10pt
            },
          })
      )

    // If no paragraphs, create one with all text
    if (paragraphs.length === 0) {
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({
              text: filledText,
              font: 'Calibri',
              size: 22,
            }),
          ],
        })
      )
    }

    // Create document
    const doc = new Document({
      sections: [
        {
          properties: {},
          children: paragraphs,
        },
      ],
    })

    // Generate document buffer
    const buffer = await Packer.toBuffer(doc)
    // Convert to Uint8Array for Web Response compatibility
    const uint8 = new Uint8Array(buffer)

    // Return as blob
    return new NextResponse(uint8, {
      headers: {
        'Content-Type':
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'Content-Disposition': 'attachment; filename="filled-document.docx"',
      },
    })
  } catch (error) {
    console.error('Document generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate document' },
      { status: 500 }
    )
  }
}


import { NextResponse } from 'next/server';
import { generateIntroPDF } from '@/lib/pdf-generator';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const pdfBuffer = generateIntroPDF();
    const uint8Array = new Uint8Array(pdfBuffer);
    
    return new NextResponse(uint8Array, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'inline; filename="xi-que-aipms-guide.pdf"',
        'Cache-Control': 'no-cache',
      },
    });
  } catch (error) {
    console.error('PDF generation error:', error);
    return NextResponse.json(
      { error: 'PDF generation failed' },
      { status: 500 }
    );
  }
}

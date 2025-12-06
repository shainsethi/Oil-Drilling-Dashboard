import { NextResponse } from 'next/server';
import { getWellData } from '@/lib/db';

export async function GET(
  request: Request,
  context: { params: Promise<{ wellId: string }> }
) {
  try {
    const { wellId: wellIdParam } = await context.params;
    const wellId = parseInt(wellIdParam);
    
    if (isNaN(wellId)) {
      return NextResponse.json(
        { error: 'Invalid well ID' },
        { status: 400 }
      );
    }

    const data = await getWellData(wellId);
    
    return NextResponse.json({ data });
  } catch (error: any) {
    console.error('Error fetching well data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch well data' },
      { status: 500 }
    );
  }
}

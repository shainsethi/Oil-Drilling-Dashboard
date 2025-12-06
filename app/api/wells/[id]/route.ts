import { NextResponse } from 'next/server';
import { getWellById } from '@/lib/db';

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const wellId = parseInt(id);
    
    if (isNaN(wellId)) {
      return NextResponse.json(
        { error: 'Invalid well ID' },
        { status: 400 }
      );
    }

    const well = await getWellById(wellId);
    
    if (!well) {
      return NextResponse.json(
        { error: 'Well not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ well });
  } catch (error: any) {
    console.error('Error fetching well:', error);
    return NextResponse.json(
      { error: 'Failed to fetch well' },
      { status: 500 }
    );
  }
}

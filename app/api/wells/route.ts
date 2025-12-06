import { NextResponse } from 'next/server';
import { getAllWells } from '@/lib/db';

export async function GET() {
  try {
    const wells = await getAllWells();
    return NextResponse.json({ wells });
  } catch (error: any) {
    console.error('Error fetching wells:', error);
    return NextResponse.json(
      { error: 'Failed to fetch wells' },
      { status: 500 }
    );
  }
}

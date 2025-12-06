import { NextRequest, NextResponse } from 'next/server';
import { generateChatResponse } from '@/lib/openai';
import { getWellData, getWellById } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, wellId, history = [] } = body;

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    // Get well data if wellId is provided
    let context: any = {};

    if (wellId) {
      const well = await getWellById(wellId);
      const wellData = await getWellData(wellId);

      context = {
        wellData,
        wellName: well?.name,
        wellDepth: well?.depth
      };
    }

    // Generate response using OpenAI (GitHub Models)
    const response = await generateChatResponse(message, context, history);

    return NextResponse.json({
      message: response,
      timestamp: new Date().toISOString()
    });

  } catch (error: any) {
    console.error('Chat error:', error);

    // Handle specific OpenAI errors
    if (error.code === 'invalid_api_key' || error.status === 401) {
      return NextResponse.json(
        { error: 'GitHub Token not configured. Please add GITHUB_TOKEN to your environment variables.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: error.message || 'Failed to generate response' },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import path from 'path';
import { parseExcelFile } from '@/lib/excel-parser';
import { createWell, insertWellData, createUploadedFile } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    // Validate file type
    if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
      return NextResponse.json(
        { error: 'Only Excel files (.xlsx, .xls) are allowed' },
        { status: 400 }
      );
    }

    // Read file buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Parse Excel file
    const { wellName, wellDepth, dataPoints } = parseExcelFile(buffer);

    // Create well in database
    const wellId = await createWell(wellName, wellDepth);

    // Update well_id for all data points
    const dataPointsWithWellId = dataPoints.map(point => ({
      ...point,
      well_id: wellId
    }));

    // Insert data points
    await insertWellData(dataPointsWithWellId);

    // Save file to uploads directory
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    const timestamp = Date.now();
    const filename = `${timestamp}-${file.name}`;
    const filepath = path.join(uploadsDir, filename);

    await writeFile(filepath, buffer);

    // Create uploaded file record
    await createUploadedFile(file.name, `/uploads/${filename}`, wellId);

    return NextResponse.json({
      success: true,
      message: 'File uploaded successfully',
      wellId,
      wellName,
      dataPointsCount: dataPoints.length
    });

  } catch (error: any) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to upload file' },
      { status: 500 }
    );
  }
}

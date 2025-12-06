import { PrismaClient } from '@prisma/client';
import { Well, WellDataPoint } from '@/types';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

// Seed mock wells if database is empty
export async function seedDatabase() {
  const wellCount = await prisma.well.count();
  
  if (wellCount === 0) {
    console.log('Seeding database with mock wells...');
    await prisma.well.createMany({
      data: [
        { name: 'Well A', depth: 5000 },
        { name: 'Well AA', depth: 4500 },
 { name: 'Well AAA', depth: 5200 },
        { name: 'Well B', depth: 4800 },
      ],
    });
    console.log('Mock wells created!');
  }
}

// Get all wells
export async function getAllWells(): Promise<Well[]> {
  await seedDatabase();
  
  const wells = await prisma.well.findMany({
    orderBy: { createdAt: 'desc' },
  });
  
  return wells.map(well => ({
    id: well.id,
    name: well.name,
    depth: well.depth,
    created_at: well.createdAt.toISOString(),
  }));
}

// Get well by ID
export async function getWellById(id: number): Promise<Well | null> {
  const well = await prisma.well.findUnique({
    where: { id },
  });
  
  if (!well) return null;
  
  return {
    id: well.id,
    name: well.name,
    depth: well.depth,
    created_at: well.createdAt.toISOString(),
  };
}

// Create well
export async function createWell(name: string, depth: number): Promise<number> {
  const well = await prisma.well.create({
    data: { name, depth },
  });
  
  return well.id;
}

// Get well data for visualization
export async function getWellData(wellId: number): Promise<WellDataPoint[]> {
  const dataPoints = await prisma.wellData.findMany({
    where: { wellId },
    orderBy: { depth: 'asc' },
  });
  
  return dataPoints.map(point => ({
    id: point.id,
    well_id: point.wellId,
    depth: point.depth,
    sand: point.sand || undefined,
    shal: point.shal || undefined,
    ls: point.ls || undefined,
    dol: point.dol || undefined,
    dt: point.dt || undefined,
    gr: point.gr || undefined,
    lithology: point.lithology || undefined,
  }));
}

// Insert well data points (bulk insert)
export async function insertWellData(dataPoints: WellDataPoint[]): Promise<void> {
  await prisma.wellData.createMany({
    data: dataPoints.map(point => ({
      wellId: point.well_id,
      depth: point.depth,
      sand: point.sand || null,
      shal: point.shal || null,
      ls: point.ls || null,
      dol: point.dol || null,
      dt: point.dt || null,
      gr: point.gr || null,
      lithology: point.lithology || null,
    })),
  });
}

// Create uploaded file record
export async function createUploadedFile(
  filename: string,
  filepath: string,
  wellId: number
): Promise<number> {
  const file = await prisma.uploadedFile.create({
    data: {
      filename,
      filepath,
      wellId,
    },
  });
  
  return file.id;
}

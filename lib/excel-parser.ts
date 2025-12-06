import * as XLSX from 'xlsx';
import { WellDataPoint } from '@/types';

export interface ParsedExcelData {
  wellName: string;
  wellDepth: number;
  dataPoints: WellDataPoint[];
}

export function parseExcelFile(buffer: Buffer): ParsedExcelData {
  // Read the Excel file
  const workbook = XLSX.read(buffer, { type: 'buffer' });
  
  // Get the first sheet
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  
  // Convert to JSON
  const jsonData: any[] = XLSX.utils.sheet_to_json(worksheet);
  
  if (jsonData.length === 0) {
    throw new Error('Excel file is empty');
  }

  // Extract well information from sheet name or first row
  const wellName = sheetName || 'Uploaded Well';
  
  // Parse data points
  const dataPoints: WellDataPoint[] = [];
  let maxDepth = 0;

  jsonData.forEach((row: any) => {
    // Handle different possible column names (case-insensitive)
    const depth = parseFloat(row.DEPTH || row.Depth || row.depth || 0);
    const sand = parseFloat(row.SAND || row.Sand || row.sand || row['%SS'] || row['%ss'] || 0);
    const shal = parseFloat(row.SHAL || row.Shal || row.shal || row['%SH'] || row['%sh'] || 0);
    const ls = parseFloat(row.LS || row.Ls || row.ls || row['%LS'] || row['%ls'] || 0);
    const dol = parseFloat(row.DOL || row.Dol || row.dol || row['%DOL'] || row['%dol'] || 0);
    const dt = parseFloat(row.DT || row.Dt || row.dt || 0);
    const gr = parseFloat(row.GR || row.Gr || row.gr || 0);
    const lithology = row.Lithology || row.lithology || row.LITHOLOGY || '';

    if (depth > 0) {
      maxDepth = Math.max(maxDepth, depth);
      
      dataPoints.push({
        well_id: 0, // Will be set when inserting
        depth,
        sand: isNaN(sand) ? undefined : sand,
        shal: isNaN(shal) ? undefined : shal,
        ls: isNaN(ls) ? undefined : ls,
        dol: isNaN(dol) ? undefined : dol,
        dt: isNaN(dt) ? undefined : dt,
        gr: isNaN(gr) ? undefined : gr,
        lithology: lithology || undefined
      });
    }
  });

  if (dataPoints.length === 0) {
    throw new Error('No valid data points found in Excel file');
  }

  // Sort by depth
  dataPoints.sort((a, b) => a.depth - b.depth);

  return {
    wellName,
    wellDepth: maxDepth,
    dataPoints
  };
}

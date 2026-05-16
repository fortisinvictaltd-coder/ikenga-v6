import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const legendsPath = path.join(process.cwd(), 'src/data/legends.json');
    const nwunyePath = path.join(process.cwd(), 'src/data/nwunye-anyi.json');
    
    const legendsContents = fs.readFileSync(legendsPath, 'utf8');
    const nwunyeContents = fs.readFileSync(nwunyePath, 'utf8');
    
    const legendsData = JSON.parse(legendsContents);
    const nwunyeData = JSON.parse(nwunyeContents);
    
    return NextResponse.json({
      legends: legendsData.legends,
      nwunye_anyi: nwunyeData
    });
  } catch (error) {
    console.error('Error reading legends:', error);
    return NextResponse.json({ error: 'Failed to load legends' }, { status: 500 });
  }
}

import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), 'src/data/lectures.json');
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const lectures = JSON.parse(fileContents);
    return NextResponse.json(lectures);
  } catch (error) {
    console.error('Error reading lectures:', error);
    return NextResponse.json({ error: 'Failed to load lectures' }, { status: 500 });
  }
}

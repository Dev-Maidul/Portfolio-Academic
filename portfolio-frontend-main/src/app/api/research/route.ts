import { NextResponse } from 'next/server';
import { getResearch } from '@/lib/contentStore';

export const dynamic = 'force-dynamic';

export async function GET() {
  const research = await getResearch();
  return NextResponse.json(research);
}

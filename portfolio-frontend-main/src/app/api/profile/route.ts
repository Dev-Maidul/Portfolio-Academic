import { NextResponse } from 'next/server';
import { getProfile } from '@/lib/contentStore';

export const dynamic = 'force-dynamic';

export async function GET() {
  const profile = await getProfile();
  return NextResponse.json(profile);
}

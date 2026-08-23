import { NextResponse } from 'next/server';
import { getProjects } from '@/lib/projectsStore';

export const dynamic = 'force-dynamic';

export async function GET() {
  const projects = await getProjects();
  return NextResponse.json(projects);
}

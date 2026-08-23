import { NextResponse } from 'next/server';
import { createMessage } from '@/lib/messagesStore';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const body = await request.json();
  const { name, email, phone, message } = body ?? {};

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: 'name, email, and message are required' },
      { status: 400 },
    );
  }

  await createMessage({
    name,
    email,
    phone: phone ?? '',
    message,
  });

  return NextResponse.json({ ok: true });
}

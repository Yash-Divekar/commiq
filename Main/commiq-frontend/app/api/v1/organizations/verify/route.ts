import { NextResponse } from 'next/server';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const identifier = searchParams.get('identifier') || '';

  if (!identifier) {
    return NextResponse.json({ success: false, message: 'identifier is required' }, { status: 400 });
  }

  try {
    const resp = await fetch(`${API_BASE}/api/v1/organizations/verify?identifier=${encodeURIComponent(identifier)}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      // include credentials only for same-origin; backend expected to be separate origin
    });

    const data = await resp.json().catch(() => ({}));
    return NextResponse.json(data, { status: resp.status });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || 'Failed to verify organization' }, { status: 500 });
  }
}

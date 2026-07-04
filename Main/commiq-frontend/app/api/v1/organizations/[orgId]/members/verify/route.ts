import { NextResponse } from 'next/server';

// Membership verify API disabled — revert to original behavior (not used).
export async function GET() {
  return NextResponse.json({ success: false, message: 'Disabled' }, { status: 410 });
}

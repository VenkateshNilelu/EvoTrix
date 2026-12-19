import { NextResponse } from 'next/server';

export function GET() {
  return NextResponse.json({
    ok: true,
    service: 'evotrix',
    timestamp: new Date().toISOString(),
  });
}

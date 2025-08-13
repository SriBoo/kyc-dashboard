import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    initiated: 654,
    underProcess: 269,
    registered: 300,
    validated: 100,
    hold: 45,
    docsPending: 100
  });
}
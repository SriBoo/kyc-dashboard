import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    newKYC: 3000,
    modifiedKYC: 320,
    change: {
      new: "+10%",
      modified: "-5%"
    }
  });
}
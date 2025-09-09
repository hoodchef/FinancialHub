import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const symbol = searchParams.get('symbol');

  if (!symbol) {
    return NextResponse.json(
      { error: 'Symbol is required' },
      { status: 400 }
    );
  }

  // Mock data for testing (replace with real API call later)
  return NextResponse.json({
    symbol: symbol.toUpperCase(),
    price: (Math.random() * 500 + 50).toFixed(2),
    change: ((Math.random() - 0.5) * 10).toFixed(2),
    changePercent: ((Math.random() - 0.5) * 5).toFixed(2),
    volume: Math.floor(Math.random() * 1000000),
  });
}

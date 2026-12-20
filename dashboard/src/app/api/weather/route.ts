import { NextResponse } from 'next/server';

// Server-side proxy for OpenWeather. The key comes from OPENWEATHER_API_KEY
// (set it in dashboard/.env.local or in your host's environment settings).
export async function GET(request: Request) {
  const apiKey = process.env.OPENWEATHER_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'OPENWEATHER_API_KEY is not set' }, { status: 500 });
  }

  const { searchParams } = new URL(request.url);
  const lat = Number(searchParams.get('lat') ?? '12.9141');
  const lng = Number(searchParams.get('lng') ?? '74.8560');
  const type = searchParams.get('type') === 'forecast' ? 'forecast' : 'weather';
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return NextResponse.json({ error: 'lat and lng must be numbers' }, { status: 400 });
  }

  const url = `https://api.openweathermap.org/data/2.5/${type}?lat=${lat}&lon=${lng}&units=metric&appid=${apiKey}`;
  try {
    const res = await fetch(url, { next: { revalidate: 600 } });
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json({ error: 'Weather service unreachable' }, { status: 502 });
  }
}

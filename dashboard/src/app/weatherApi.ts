// Weather calls go through the server route /api/weather, which holds the
// OpenWeather key in OPENWEATHER_API_KEY, so the key never reaches the browser.
export async function getLocalWeather(lat: number, lng: number) {
  try {
    const res = await fetch(`/api/weather?type=weather&lat=${lat}&lng=${lng}`);
    return await res.json();
  } catch (error) {
    return null;
  }
}

export async function getFloodRisk(lat: number, lng: number) {
  try {
    const res = await fetch(`/api/weather?type=forecast&lat=${lat}&lng=${lng}`);
    return await res.json();
  } catch (error) {
    return null;
  }
}

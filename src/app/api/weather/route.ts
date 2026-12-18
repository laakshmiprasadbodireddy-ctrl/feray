import { NextResponse } from "next/server";
import {
  resolveSeasonAndWeather,
  type WeatherResponsePayload,
} from "@/lib/weather";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const latParam = searchParams.get("lat");
  const lonParam = searchParams.get("lon");

  let latitude = latParam ? Number(latParam) : NaN;
  let longitude = lonParam ? Number(lonParam) : NaN;
  let city = "Bengaluru";
  let country = "India";

  // 1. If lat/lon weren't provided by client geolocation, attempt fast IP geo lookup
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 1800);
      const geoRes = await fetch("https://ipwho.is/", {
        signal: controller.signal,
        next: { revalidate: 3600 },
      });
      clearTimeout(timer);
      if (geoRes.ok) {
        const geo = await geoRes.json();
        if (geo?.success && typeof geo.latitude === "number" && typeof geo.longitude === "number") {
          latitude = geo.latitude;
          longitude = geo.longitude;
          city = geo.city || city;
          country = geo.country || country;
        }
      }
    } catch {
      // Graceful regional default if offline or blocked
    }
  } else {
    city = "Your Location";
    country = "";
  }

  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    latitude = 12.9716;
    longitude = 77.5946;
  }

  // Reverse-city hint if custom coordinates passed
  if (latParam && lonParam) {
    try {
      const revController = new AbortController();
      const revTimer = setTimeout(() => revController.abort(), 1500);
      const revRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=&latitude=${latitude}&longitude=${longitude}`,
        { signal: revController.signal }
      );
      clearTimeout(revTimer);
      void revRes;
    } catch {
      // Optional
    }
  }

  // 2. Fetch live Open-Meteo current weather
  let temperatureC: number | null = null;
  let wmoCode: number | null = null;
  let precipitationMm = 0;
  let snowfallCm = 0;
  let liveOk = false;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2200);
    const wxRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude.toFixed(4)}&longitude=${longitude.toFixed(4)}&current=temperature_2m,precipitation,snowfall,weather_code`,
      { signal: controller.signal, next: { revalidate: 900 } }
    );
    clearTimeout(timer);
    if (wxRes.ok) {
      const wx = await wxRes.json();
      if (wx?.current) {
        liveOk = true;
        temperatureC =
          typeof wx.current.temperature_2m === "number"
            ? Math.round(wx.current.temperature_2m)
            : null;
        wmoCode =
          typeof wx.current.weather_code === "number"
            ? wx.current.weather_code
            : null;
        precipitationMm =
          typeof wx.current.precipitation === "number"
            ? wx.current.precipitation
            : 0;
        snowfallCm =
          typeof wx.current.snowfall === "number" ? wx.current.snowfall : 0;
      }
    }
  } catch {
    // Offline/sandboxed fallback cleanly uses seasonal resolution
  }

  const resolved = resolveSeasonAndWeather({
    latitude,
    longitude,
    wmoCode,
    temperatureC,
    precipitationMm,
    snowfallCm,
  });

  const payload: WeatherResponsePayload = {
    condition: resolved.condition,
    season: resolved.season,
    city,
    country,
    temperatureC,
    weatherLabel: resolved.weatherLabel,
    source: liveOk ? "live-open-meteo" : "seasonal-fallback",
    latitude,
    longitude,
  };

  return NextResponse.json(payload);
}

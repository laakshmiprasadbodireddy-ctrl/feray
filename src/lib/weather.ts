export type WeatherCondition = "clear" | "rain" | "snow" | "mist";
export type SeasonName = "Winter" | "Spring" | "Summer" | "Monsoon" | "Autumn";

export interface WeatherResponsePayload {
  condition: WeatherCondition;
  season: SeasonName;
  city: string;
  country: string;
  temperatureC: number | null;
  weatherLabel: string;
  source: "live-open-meteo" | "seasonal-fallback";
  latitude: number;
  longitude: number;
}

/**
 * Resolves meteorological season and seasonal precipitation atmosphere
 * using latitude & date, honoring explicit WMO precipitation codes when live.
 */
export function resolveSeasonAndWeather({
  latitude,
  longitude,
  date = new Date(),
  wmoCode,
  temperatureC,
  precipitationMm = 0,
  snowfallCm = 0,
}: {
  latitude: number;
  longitude: number;
  date?: Date;
  wmoCode?: number | null;
  temperatureC?: number | null;
  precipitationMm?: number;
  snowfallCm?: number;
}): {
  season: SeasonName;
  condition: WeatherCondition;
  weatherLabel: string;
} {
  const month = date.getUTCMonth(); // 0 = Jan, 11 = Dec
  const isNorth = latitude >= 0;
  const isSouthAsia =
    latitude >= 5 && latitude <= 36 && longitude >= 66 && longitude <= 98;

  let season: SeasonName;
  if (isSouthAsia && month >= 5 && month <= 8) {
    season = "Monsoon";
  } else if (isNorth) {
    if (month === 11 || month === 0 || month === 1) season = "Winter";
    else if (month >= 2 && month <= 4) season = "Spring";
    else if (month >= 5 && month <= 7) season = "Summer";
    else season = "Autumn";
  } else {
    if (month >= 5 && month <= 7) season = "Winter";
    else if (month >= 8 && month <= 10) season = "Spring";
    else if (month === 11 || month <= 1) season = "Summer";
    else season = "Autumn";
  }

  // 1. Live WMO precipitation / sky checks
  if (
    snowfallCm > 0 ||
    (wmoCode !== undefined &&
      wmoCode !== null &&
      ((wmoCode >= 71 && wmoCode <= 77) || wmoCode === 85 || wmoCode === 86))
  ) {
    return { season, condition: "snow", weatherLabel: "Live Winter Snowfall" };
  }

  if (
    precipitationMm > 0.1 ||
    (wmoCode !== undefined &&
      wmoCode !== null &&
      ((wmoCode >= 51 && wmoCode <= 67) ||
        (wmoCode >= 80 && wmoCode <= 82) ||
        wmoCode >= 95))
  ) {
    return { season, condition: "rain", weatherLabel: "Live Rainfall" };
  }

  if (wmoCode === 45 || wmoCode === 48) {
    return { season, condition: "mist", weatherLabel: "Morning Mist / Fog" };
  }

  // 2. Seasonal atmospheric reflection when live sky is dry/unavailable
  if (season === "Winter") {
    return {
      season,
      condition: "snow",
      weatherLabel:
        temperatureC !== null && temperatureC !== undefined && temperatureC <= 12
          ? "Winter Snow Ambience"
          : "Winter Season · Snowfall Layer",
    };
  }

  if (season === "Monsoon") {
    return {
      season,
      condition: "rain",
      weatherLabel: "Rainy Season · Monsoon Rain",
    };
  }

  return { season, condition: "clear", weatherLabel: `${season} · Clear Sky` };
}

// import type { schemas } from "@generated/Weather";

export interface WeatherItem {
  dt: number; // Unix timestamp
  dt_txt: string; // "YYYY-MM-DD HH:mm:ss"
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
    sea_level: number;
    grnd_level: number;
    temp_kf: number;
  };
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
  clouds: {
    all: number;
  };
  wind: {
    speed: number;
    deg: number;
    gust: number;
  };
  visibility: number;
  pop: number;
  sys: {
    pod: string;
  };
}

export interface WeatherForecast {
  list: WeatherItem[];
  city: {
    id: number;
    name: string;
    coord: {
      lat: number;
      lon: number;
    };
    country: string;
    population: number;
    timezone: number;
    sunrise: string;
    sunset: string;
  };
  cached: boolean;
  timestamp: string;
}

export function abridgeWeatherForecastMiddleItem(
  fullForecast: WeatherForecast
): WeatherForecast {
  const items = fullForecast.list;
  const dailyForecasts = new Map<string, WeatherItem[]>();

  // Group items by day
  for (const item of items) {
    const date = item.dt_txt.split(" ")[0]; // Extract YYYY-MM-DD
    if (!dailyForecasts.has(date)) {
      dailyForecasts.set(date, []);
    }
    dailyForecasts.get(date)?.push(item);
  }

  const abridgedItems: WeatherItem[] = [];

  // For each day, find the middle item
  for (const [date, dailyItems] of dailyForecasts.entries()) {
    // Sort items by dt (Unix timestamp) to ensure correct chronological order for the day
    dailyItems.sort((a, b) => a.dt - b.dt);

    if (dailyItems.length > 0) {
      // Calculate the middle index. Math.floor will handle even/odd lengths correctly:
      // Length 1: index 0
      // Length 2: index 0 (first of two)
      // Length 3: index 1 (true middle)
      // Length 4: index 1 (one of the two middle ones, leaning towards earlier)
      const middleIndex = Math.floor((dailyItems.length - 1) / 2);
      // const middleIndex = Math.floor((dailyItems.length - 1) / 2 + 4) || 4; // add 4 to the middle index to get the middle item of the day

      abridgedItems.push(dailyItems[middleIndex]);
    }
  }

  // Sort the final abridged items by date to maintain chronological order
  abridgedItems.sort((a, b) => a.dt - b.dt);

  // Create a new WeatherForecast object with the abridged list
  const abridgedForecast: WeatherForecast = {
    ...fullForecast, // Copy all other properties from the original object
    list: abridgedItems, // Replace the 'list' with our new abridged array
  };

  return abridgedForecast;
}

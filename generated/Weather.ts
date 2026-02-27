import { makeApi, Zodios, type ZodiosOptions } from "@zodios/core";
import { z } from "zod";

type CurrentWeatherResponse = {
  location: Location;
  weather: WeatherCondition;
  temperature: Temperature;
  wind: Wind;
  atmosphere: Atmosphere;
  precipitation?: Precipitation | undefined;
  timestamp: string;
  cached: boolean;
};
type ErrorResponse = {
  error: ErrorDetails;
};
type RateLimitError = {
  error: RateLimitErrorDetails;
};
type Location = {
  name: string;
  country: string;
  coordinates: Coordinates;
  timezone: number;
  sunrise: string;
  sunset: string;
};
type Coordinates = {
  lat: number;
  lon: number;
};
type WeatherCondition = {
  id: number;
  main: string;
  description: string;
  icon: string;
};
type Temperature = {
  current: number;
  feels_like: number;
  min: number;
  max: number;
  unit: "\u00B0C" | "\u00B0F";
};
type Wind = {
  speed: number;
  direction: number;
  gust?: number | undefined;
  unit: "m/s" | "mph";
};
type Atmosphere = {
  humidity: number;
  pressure: number;
  visibility: number;
  cloudiness: number;
};
type Precipitation = Partial<{
  rain: RainVolume;
  snow: SnowVolume;
}>;
type RainVolume = Partial<{
  "1h": number;
  "3h": number;
}>;
type SnowVolume = Partial<{
  "1h": number;
  "3h": number;
}>;
type ErrorDetails = {
  code: number;
  message: string;
  details?: string | undefined;
};
type RateLimitErrorDetails = {
  code: 429;
  message: "Rate limit exceeded";
  retryAfter?: number | undefined;
};
type FiveDayForecastResponse = {
  list: Array<{
    dt: number;
    main: {
      temp: number;
      feels_like: number;
      temp_min: number;
      temp_max: number;
      pressure: number;
      sea_level: number;
      grnd_level: number;
      humidity: number;
      temp_kf?: number | undefined;
    };
    weather: Array<WeatherCondition>;
    clouds: {
      all: number;
    };
    wind: {
      speed: number;
      deg: number;
      gust?: number | undefined;
    };
    visibility: number;
    pop: number;
    sys: {
      pod: string;
    };
    dt_txt: string;
  }>;
  city: {
    id: number;
    name: string;
    coord: Coordinates;
    country: string;
    population: number;
    timezone: number;
    sunrise: string;
    sunset: string;
  };
  cached: boolean;
  timestamp: string;
};

const Coordinates: z.ZodType<Coordinates> = z
  .object({ lat: z.number(), lon: z.number() })
  .strict()
  .passthrough();
const Location: z.ZodType<Location> = z
  .object({
    name: z.string(),
    country: z.string(),
    coordinates: Coordinates,
    timezone: z.number(),
    sunrise: z.string().datetime({ offset: true }),
    sunset: z.string().datetime({ offset: true }),
  })
  .strict()
  .passthrough();
const WeatherCondition: z.ZodType<WeatherCondition> = z
  .object({
    id: z.number(),
    main: z.string(),
    description: z.string(),
    icon: z.string(),
  })
  .strict()
  .passthrough();
const Temperature: z.ZodType<Temperature> = z
  .object({
    current: z.number(),
    feels_like: z.number(),
    min: z.number(),
    max: z.number(),
    unit: z.enum(["°C", "°F"]),
  })
  .strict()
  .passthrough();
const Wind: z.ZodType<Wind> = z
  .object({
    speed: z.number(),
    direction: z.number(),
    gust: z.number().optional(),
    unit: z.enum(["m/s", "mph"]),
  })
  .strict()
  .passthrough();
const Atmosphere: z.ZodType<Atmosphere> = z
  .object({
    humidity: z.number(),
    pressure: z.number(),
    visibility: z.number(),
    cloudiness: z.number(),
  })
  .strict()
  .passthrough();
const RainVolume: z.ZodType<RainVolume> = z
  .object({ "1h": z.number(), "3h": z.number() })
  .partial()
  .strict()
  .passthrough();
const SnowVolume: z.ZodType<SnowVolume> = z
  .object({ "1h": z.number(), "3h": z.number() })
  .partial()
  .strict()
  .passthrough();
const Precipitation: z.ZodType<Precipitation> = z
  .object({ rain: RainVolume, snow: SnowVolume })
  .partial()
  .strict()
  .passthrough();
const CurrentWeatherResponse: z.ZodType<CurrentWeatherResponse> = z
  .object({
    location: Location,
    weather: WeatherCondition,
    temperature: Temperature,
    wind: Wind,
    atmosphere: Atmosphere,
    precipitation: Precipitation.optional(),
    timestamp: z.string().datetime({ offset: true }),
    cached: z.boolean(),
  })
  .strict()
  .passthrough();
const ErrorDetails: z.ZodType<ErrorDetails> = z
  .object({
    code: z.number(),
    message: z.string(),
    details: z.string().optional(),
  })
  .strict()
  .passthrough();
const ErrorResponse: z.ZodType<ErrorResponse> = z
  .object({ error: ErrorDetails })
  .strict()
  .passthrough();
const RateLimitErrorDetails: z.ZodType<RateLimitErrorDetails> = z
  .object({
    code: z.literal(429),
    message: z.literal("Rate limit exceeded"),
    retryAfter: z.number().optional(),
  })
  .strict()
  .passthrough();
const RateLimitError: z.ZodType<RateLimitError> = z
  .object({ error: RateLimitErrorDetails })
  .strict()
  .passthrough();
const FiveDayForecastResponse: z.ZodType<FiveDayForecastResponse> = z
  .object({
    list: z.array(
      z
        .object({
          dt: z.number(),
          main: z
            .object({
              temp: z.number(),
              feels_like: z.number(),
              temp_min: z.number(),
              temp_max: z.number(),
              pressure: z.number(),
              sea_level: z.number(),
              grnd_level: z.number(),
              humidity: z.number(),
              temp_kf: z.number().optional(),
            })
            .strict()
            .passthrough(),
          weather: z.array(WeatherCondition),
          clouds: z.object({ all: z.number() }).strict().passthrough(),
          wind: z
            .object({
              speed: z.number(),
              deg: z.number(),
              gust: z.number().optional(),
            })
            .strict()
            .passthrough(),
          visibility: z.number(),
          pop: z.number(),
          sys: z.object({ pod: z.string() }).strict().passthrough(),
          dt_txt: z.string(),
        })
        .strict()
        .passthrough()
    ),
    city: z
      .object({
        id: z.number(),
        name: z.string(),
        coord: Coordinates,
        country: z.string(),
        population: z.number(),
        timezone: z.number(),
        sunrise: z.string().datetime({ offset: true }),
        sunset: z.string().datetime({ offset: true }),
      })
      .strict()
      .passthrough(),
    cached: z.boolean(),
    timestamp: z.string().datetime({ offset: true }),
  })
  .strict()
  .passthrough();

export const schemas = {
  Coordinates,
  Location,
  WeatherCondition,
  Temperature,
  Wind,
  Atmosphere,
  RainVolume,
  SnowVolume,
  Precipitation,
  CurrentWeatherResponse,
  ErrorDetails,
  ErrorResponse,
  RateLimitErrorDetails,
  RateLimitError,
  FiveDayForecastResponse,
};

const endpoints = makeApi([
  {
    method: "get",
    path: "/weather/current",
    alias: "getWeathercurrent",
    description: `Retrieves current weather data for a specified city using the OpenWeather API.`,
    requestFormat: "json",
    parameters: [
      {
        name: "lat",
        type: "Query",
        schema: z.number().nullish(),
      },
      {
        name: "lon",
        type: "Query",
        schema: z.number().nullish(),
      },
      {
        name: "city",
        type: "Query",
        schema: z.string().optional(),
      },
      {
        name: "units",
        type: "Query",
        schema: z.enum(["metric", "imperial"]).optional().default("metric"),
      },
      {
        name: "lang",
        type: "Query",
        schema: z.string().min(2).max(2).optional().default("en"),
      },
    ],
    response: CurrentWeatherResponse,
    errors: [
      {
        status: 400,
        description: `Invalid request parameters`,
        schema: ErrorResponse,
      },
      {
        status: 401,
        description: `Invalid API key`,
        schema: ErrorResponse,
      },
      {
        status: 404,
        description: `City not found`,
        schema: ErrorResponse,
      },
      {
        status: 429,
        description: `Rate limit exceeded`,
        schema: RateLimitError,
      },
      {
        status: 500,
        description: `Internal server error`,
        schema: ErrorResponse,
      },
      {
        status: 503,
        description: `Service unavailable - OpenWeather API unreachable`,
        schema: ErrorResponse,
      },
      {
        status: 504,
        description: `Gateway timeout - OpenWeather API timed out`,
        schema: ErrorResponse,
      },
    ],
  },
  {
    method: "get",
    path: "/weather/five-day-forecast",
    alias: "getWeatherfiveDayForecast",
    description: `Retrieves five day forecast weather data for a location using the OpenWeather API.`,
    requestFormat: "json",
    parameters: [
      {
        name: "lat",
        type: "Query",
        schema: z.number().nullish(),
      },
      {
        name: "lon",
        type: "Query",
        schema: z.number().nullish(),
      },
      {
        name: "units",
        type: "Query",
        schema: z.enum(["metric", "imperial"]).optional().default("metric"),
      },
      {
        name: "lang",
        type: "Query",
        schema: z.string().min(2).max(2).optional().default("en"),
      },
    ],
    response: FiveDayForecastResponse,
    errors: [
      {
        status: 400,
        description: `Invalid request parameters`,
        schema: ErrorResponse,
      },
      {
        status: 401,
        description: `Invalid API key`,
        schema: ErrorResponse,
      },
      {
        status: 404,
        description: `Location not found`,
        schema: ErrorResponse,
      },
      {
        status: 429,
        description: `Rate limit exceeded`,
        schema: RateLimitError,
      },
      {
        status: 500,
        description: `Internal server error`,
        schema: ErrorResponse,
      },
      {
        status: 503,
        description: `Service unavailable - OpenWeather API unreachable`,
        schema: ErrorResponse,
      },
      {
        status: 504,
        description: `Gateway timeout - OpenWeather API timed out`,
        schema: ErrorResponse,
      },
    ],
  },
]);

export const WeatherApi = new Zodios("http://localhost:3000/", endpoints);

export function createApiClient(baseUrl: string, options?: ZodiosOptions) {
  return new Zodios(baseUrl, endpoints, options);
}

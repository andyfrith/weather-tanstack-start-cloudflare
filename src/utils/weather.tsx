import { queryOptions } from "@tanstack/react-query";
import axios from "redaxios";
import { type schemas } from "@generated/Weather";
import { z } from "zod";

type Forecast = z.infer<typeof schemas.FiveDayForecastResponse>;
type CurrentWeather = z.infer<typeof schemas.CurrentWeatherResponse>;

export const DEPLOY_URL = "http://localhost:5173";

export const weathersQueryOptions = () =>
  queryOptions({
    queryKey: ["weather"],
    queryFn: () =>
      axios
        .get<Array<CurrentWeather>>(DEPLOY_URL + "/api/weather/current")
        .then((r) => r.data)
        .catch(() => {
          throw new Error("Failed to fetch weathers");
        }),
  });

export const weatherQueryOptions = (city: string) =>
  queryOptions({
    queryKey: ["weather", city],
    queryFn: () =>
      axios
        .get<CurrentWeather>(DEPLOY_URL + "/api/weather/current/" + city)
        .then((r) => r.data)
        .catch(() => {
          throw new Error("Failed to fetch weather");
        }),
  });

export const fiveDayForecastQueryOptions = (params: {
  lat: number;
  lon: number;
}) =>
  queryOptions({
    queryKey: ["fiveDayForecast", params.lat, params.lon],
    queryFn: () =>
      axios
        .get<Forecast>(
          DEPLOY_URL + `/api/weather/forecast/${params.lat}/${params.lon}`
        )
        .then((r) => r.data)
        .catch(() => {
          throw new Error("Failed to fetch five day forecast");
        }),
  });

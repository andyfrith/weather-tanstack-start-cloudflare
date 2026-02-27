import { createFileRoute } from "@tanstack/react-router";
import { WeatherApi } from "@generated/Weather";

export const Route = createFileRoute("/api/weather/forecast/$lat/$lon")({
  server: {
    handlers: {
      GET: async ({
        request,
        params,
      }: {
        request: Request;
        params: { lat: string; lon: string };
      }) => {
        const res = await WeatherApi.getWeatherfiveDayForecast({
          queries: {
            lat: Number(params.lat),
            lon: Number(params.lon),
          },
        });
        return Response.json(res);
      },
    },
  },
});

import { createFileRoute } from "@tanstack/react-router";
import { WeatherApi } from "@generated/Weather";

export const Route = createFileRoute("/api/weather/current/$city")({
  server: {
    handlers: {
      GET: async ({ request, params }) => {
        console.info("Fetching weather... @", request.url);
        const res = await WeatherApi.getWeathercurrent({
          queries: {
            city: params.city,
          },
        });
        return Response.json(res);
      },
    },
  },
});

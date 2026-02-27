import { getWeatherDef, getNameDataDef } from "@/tools/weather/definitions";

export const getWeatherServer = getWeatherDef.server(
  async ({ location }: { location: string }) => {
    const response = await fetch(
      `http://localhost:3000/weather/current?city=${location}`
    );
    const data = (await response.json()) as {
      temperature: { current: number; min: number; max: number };
      location: { name: string; country: string };
      weather: { description: string };
    };
    return {
      temperature: {
        current: data.temperature.current,
        min: data.temperature.min,
        max: data.temperature.max,
      },
      location: {
        name: data.location.name,
        country: data.location.country,
      },
      weather: {
        description: data.weather.description,
      },
    };
  }
);

export const getNameData = getNameDataDef.server(async () => {
  // Access local data
  return { data: { name: "Andy" } };
});

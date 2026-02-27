import { toolDefinition } from "@tanstack/ai";
import z from "zod";

export const getWeatherDef = toolDefinition({
  name: "get_weather",
  description: "Get the current weather for a location",
  inputSchema: z.object({
    location: z.string().describe("The city and state, e.g. San Francisco, CA"),
  }),
  outputSchema: z.object({
    temperature: z.object({
      current: z.number(),
      min: z.number(),
      max: z.number(),
    }),
    location: z.object({
      name: z.string(),
      country: z.string(),
    }),
    weather: z.object({
      description: z.string(),
    }),
  }),
});

export const getNameDataDef = toolDefinition({
  name: "get_name_data",
  description: "Get name data",
  // inputSchema: z.object({
  //   key: z.string(),
  // }),
  outputSchema: z.object({
    data: z.object({
      name: z.string(),
    }),
  }),
});

import { makeApi, Zodios, type ZodiosOptions } from "@zodios/core";
import { z } from "zod";

const HealthCheckResponse = z
  .object({
    status: z.enum(["healthy", "degraded", "unhealthy"]),
    timestamp: z.string().datetime({ offset: true }),
    version: z.string(),
    uptime: z.number(),
  })
  .strict()
  .passthrough();

export const schemas = {
  HealthCheckResponse,
};

const endpoints = makeApi([
  {
    method: "get",
    path: "/health",
    alias: "getHealth",
    description: `Returns the health status of the Weather API service.`,
    requestFormat: "json",
    response: HealthCheckResponse,
  },
]);

export const HealthApi = new Zodios("http://localhost:3000/", endpoints);

export function createApiClient(baseUrl: string, options?: ZodiosOptions) {
  return new Zodios(baseUrl, endpoints, options);
}

import { makeApi, Zodios, type ZodiosOptions } from "@zodios/core";
import { z } from "zod";

const endpoints = makeApi([
  {
    method: "post",
    path: "/ai/text",
    alias: "postAitext",
    description: `Returns the text of the AI service.`,
    requestFormat: "json",
    parameters: [
      {
        name: "body",
        type: "Body",
        schema: z.object({ prompt: z.string() }).strict().passthrough(),
      },
    ],
    response: z.object({ text: z.string() }).strict().passthrough(),
  },
  {
    method: "post",
    path: "/ai/ollama/text",
    alias: "postAiollamatext",
    description: `Returns the text of the Ollama AI service.`,
    requestFormat: "json",
    parameters: [
      {
        name: "body",
        type: "Body",
        schema: z.object({ prompt: z.string() }).strict().passthrough(),
      },
    ],
    response: z.object({ text: z.string() }).strict().passthrough(),
  },
]);

export const AIApi = new Zodios("http://localhost:3000/", endpoints);

export function createApiClient(baseUrl: string, options?: ZodiosOptions) {
  return new Zodios(baseUrl, endpoints, options);
}

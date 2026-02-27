import { chat, toServerSentEventsResponse } from "@tanstack/ai";
import { ollamaText } from "@tanstack/ai-ollama";
import { createFileRoute } from "@tanstack/react-router";
import { getNameData, getWeatherServer } from "@/tools/weather/server";

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }: { request: Request }) => {
        try {
          const body = (await request.json()) as { messages?: unknown };
          const { messages } = body;
          console.log("Chat API received messages:", messages);

          if (!messages || !Array.isArray(messages) || messages.length === 0) {
            return new Response(
              JSON.stringify({
                error: "Invalid messages: expected non-empty array",
              }),
              {
                status: 400,
                headers: { "Content-Type": "application/json" },
              }
            );
          }

          const stream = chat({
            adapter: ollamaText("llama3.1"),
            messages,
            // tools: [getNameData],
          });

          console.log("messages", messages);

          return toServerSentEventsResponse(stream);
        } catch (error) {
          console.error("Chat API error:", error);
          return new Response(
            JSON.stringify({
              error:
                error instanceof Error ? error.message : "An error occurred",
            }),
            {
              status: 500,
              headers: { "Content-Type": "application/json" },
            }
          );
        }
      },
    },
  },
});

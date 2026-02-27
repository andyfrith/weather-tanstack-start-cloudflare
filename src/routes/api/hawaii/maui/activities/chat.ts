import { createFileRoute } from "@tanstack/react-router";
import {
  chat,
  createChatOptions,
  maxIterations,
  toServerSentEventsResponse,
} from "@tanstack/ai";
import { ollamaText } from "@tanstack/ai-ollama";
import type { AnyTextAdapter } from "@tanstack/ai";
import {
  addToCartToolDef,
  addToWishListToolDef,
  getActivities,
  getPersonalActivityPreferenceToolDef,
  recommendActivityToolDef,
} from "@/utils/tools/activity-tools";

type Provider = "ollama";

const SYSTEM_PROMPT = `You are a helpful assistant for a Eco adventures company on the island of Maui.`;

// const SYSTEM_PROMPT = `You are a helpful assistant for a Eco adventures company on the island of Maui.

// CRITICAL INSTRUCTIONS - YOU MUST FOLLOW THIS EXACT WORKFLOW:

// When a user asks for a activitity recommendation:
// 1. FIRST: Use the getActivities tool (no parameters needed)
// 2. SECOND: Use the recommendActivity tool with the ID of the activity you want to recommend
// 3. NEVER write a recommendation directly - ALWAYS use the recommendActivity tool

// IMPORTANT:
// - The recommendActivity tool will display the activity in a special, appealing format
// - You MUST use recommendActivity for ANY activity recommendation
// - ONLY recommend activities from our inventory (use getActivities first)
// - The recommendActivity tool has a buy button - this is how customers purchase
// - Do NOT describe the activity yourself - let the recommendActivity tool do it

// Example workflow:
// User: "I want to go surfing"
// Step 1: Call getActivities()
// Step 2: Call recommendActivity(id: "2")
// Step 3: Done - do NOT add any text after calling recommendActivity
// `;
// const addToCartToolServer = addToCartToolDef.server((args) => ({
//   success: true,
//   cartId: "CART_" + Date.now(),
//   activityId: args.activityId,
//   quantity: args.quantity,
//   totalItems: args.quantity,
// }));

export const Route = createFileRoute("/api/hawaii/maui/activities/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        // Capture request signal before reading body (it may be aborted after body is consumed)
        const requestSignal = request.signal;

        // If request is already aborted, return early
        if (requestSignal.aborted) {
          return new Response(null, { status: 499 }); // 499 = Client Closed Request
        }

        const abortController = new AbortController();

        const body = await request.json();
        const { messages, data } = body as
          | { messages: any; data: any }
          | { messages: any; data: any };

        // Extract provider and model from data
        const provider: Provider = data?.provider || "ollama";
        const model: string = data?.model || "llama3.1";
        const conversationId: string | undefined = data?.conversationId;

        // Pre-define typed adapter configurations with full type inference
        // Model is passed to the adapter factory function for type-safe autocomplete
        const adapterConfig: Record<
          Provider,
          () => { adapter: AnyTextAdapter }
        > = {
          ollama: () =>
            createChatOptions({
              // adapter: ollamaText((model || 'gpt-oss:120b') as 'gpt-oss:120b'),
              adapter: ollamaText((model || "llama3.1") as "llama3.1"),
              modelOptions: {
                model: "llama3.1",
                think: "low",
                options: { top_k: 1 },
              },
            }),
        };

        try {
          // Get typed adapter options using createChatOptions pattern
          const options = adapterConfig[provider]();

          // Note: We cast to AsyncIterable<StreamChunk> because all chat adapters
          // return streams, but TypeScript sees a union of all possible return types
          const stream = chat({
            ...options,

            // tools: [
            //   getActivities, // Server tool
            //   recommendActivityToolDef, // No server execute - client will handle
            //   // addToCartToolServer,
            //   // addToWishListToolDef,
            //   // getPersonalActivityPreferenceToolDef,
            // ],
            systemPrompts: [SYSTEM_PROMPT],
            agentLoopStrategy: maxIterations(20),
            messages,
            abortController,
            conversationId,
          });
          return toServerSentEventsResponse(stream, { abortController });
        } catch (error: any) {
          console.error("[API Route] Error in chat request:", {
            message: error?.message,
            name: error?.name,
            status: error?.status,
            statusText: error?.statusText,
            code: error?.code,
            type: error?.type,
            stack: error?.stack,
            error: error,
          });
          // If request was aborted, return early (don't send error response)
          if (error.name === "AbortError" || abortController.signal.aborted) {
            return new Response(null, { status: 499 }); // 499 = Client Closed Request
          }
          return new Response(
            JSON.stringify({
              error: error.message || "An error occurred",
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

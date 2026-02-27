import { useEffect, useRef, useState } from "react";
import { useChat, fetchServerSentEvents } from "@tanstack/ai-react";
import { UIMessage } from "@tanstack/ai-client";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import { ThinkingPart } from "@tanstack/ai-react-ui";
// import { recommendActivityToolDef } from "@/lib/tools/activity-tools";
import ActivityRecommendation from "@/components/maps/hawaii/maui/activities/ActivityRecommendation";

// const recommendActivityToolClient = recommendActivityToolDef.client(
//   ({ id }) => ({
//     id: +id,
//   })
// );

// const tools = clientTools(recommendActivityToolClient);

export function Chat() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, isLoading } = useChat({
    connection: fetchServerSentEvents("/api/hawaii/maui/activities/chat"),
    // tools,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      sendMessage(input);
      setInput("");
    }
  };

  function Messages({ messages }: { messages: UIMessage[] }) {
    const messagesContainerRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
      if (messagesContainerRef.current) {
        messagesContainerRef.current.scrollTop =
          messagesContainerRef.current.scrollHeight;
      }
    }, [messages]);

    if (!messages.length) {
      return null;
    }
    return (
      <div
        ref={messagesContainerRef}
        className="flex-1 overflow-y-auto px-4 py-4"
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={`p-4 rounded-lg mb-2 ${
              message.role === "assistant"
                ? "bg-linear-to-r from-orange-500/5 to-red-600/5"
                : "bg-transparent"
            }`}
          >
            <div className="flex items-start gap-4">
              {message.role === "assistant" ? (
                <div className="w-8 h-8 rounded-lg bg-linear-to-r from-orange-500 to-red-600 flex items-center justify-center text-sm font-medium text-white shrink-0">
                  AI
                </div>
              ) : (
                <div className="w-8 h-8 rounded-lg bg-gray-700 flex items-center justify-center text-sm font-medium text-white shrink-0">
                  U
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              {message.parts.map((part, idx) => {
                if (part.type === "thinking") {
                  const isComplete = message.parts
                    .slice(idx + 1)
                    .some((p) => p.type === "text");
                  return (
                    <div
                      key={idx}
                      className="mt-2 mb-2"
                      // className="text-sm text-gray-500 italic mb-2"
                    >
                      {/* 💭 Thinking: {part.content} */}
                      <ThinkingPart
                        content={part.content}
                        isComplete={isComplete}
                        className="p-4 bg-gray-800/50 border border-gray-700/50 rounded-lg"
                      />
                    </div>
                  );
                }
                if (part.type === "text") {
                  return (
                    <div
                      key={`text-${idx}`}
                      className="text-black prose dark:prose-invert max-w-none"
                    >
                      <ReactMarkdown
                        rehypePlugins={[
                          rehypeRaw,
                          rehypeSanitize,
                          rehypeHighlight,
                          remarkGfm,
                        ]}
                      >
                        {part.content}
                      </ReactMarkdown>
                    </div>
                  );
                }
                // // Activity recommendation card
                if (
                  part.type === "tool-call" &&
                  part.name === "recommendActivity" &&
                  part.output
                ) {
                  return (
                    <div key={part.id} className="mt-2">
                      <ActivityRecommendation id={part.output?.id} />
                    </div>
                  );
                }
                return null;
              })}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        <Messages messages={messages} />
      </div>
      {/* Input */}
      <div className="border-t border-orange-500/10backdrop-blur-sm">
        <div className="relative">
          <form onSubmit={handleSubmit} className="p-4 border-t">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 px-4 py-2 border rounded-lg"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"
              >
                Send
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

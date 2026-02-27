import { useState, useEffect } from "react";
import { useChat, fetchServerSentEvents } from "@tanstack/ai-react";

export function Chat() {
  const [input, setInput] = useState("");
  // Track the current streaming content for the latest assistant message
  const [streamingContent, setStreamingContent] = useState("");

  const { messages, sendMessage, isLoading, error } = useChat({
    connection: fetchServerSentEvents("/api/chat"),
    onChunk: (chunk: unknown) => {
      const c = chunk as {
        type?: string;
        content?: string;
      };
      // Capture content from streaming chunks
      if (c.type === "content" && c.content) {
        setStreamingContent(c.content);
      }
      // Clear streaming content when done (content should be in message parts)
      if (c.type === "done") {
        // Keep the streaming content as fallback if parts are empty
      }
    },
  });

  // Reset streaming content when a new user message is sent
  useEffect(() => {
    if (isLoading) {
      setStreamingContent("");
    }
  }, [isLoading]);

  // Debug: Log errors
  useEffect(() => {
    if (error) {
      console.error("Chat error:", error);
    }
  }, [error]);

  /**
   * Gets the display content for an assistant message.
   * Falls back to streaming content if parts are empty.
   */
  const getAssistantContent = (
    message: (typeof messages)[0],
    isLast: boolean
  ): string => {
    // First try to get content from parts
    const textParts = message.parts.filter((p) => p.type === "text");
    if (textParts.length > 0) {
      return textParts.map((p) => p.content).join("");
    }
    // For the last assistant message with empty parts, use streaming content
    if (isLast) {
      return streamingContent;
    }
    return "";
  };

  // Find the index of the last assistant message
  const lastAssistantIndex = messages.reduce(
    (lastIdx, msg, idx) => (msg.role === "assistant" ? idx : lastIdx),
    -1
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      sendMessage(input);
      setInput("");
    }
  };

  return (
    <div className="flex flex-col h-[900px] w-[500px]">
      {/* Error Display */}
      {error && (
        <div className="p-4 bg-red-100 text-red-700 border-b border-red-200">
          <strong>Error:</strong> {error.message || String(error)}
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        {messages.map((message, index) => (
          <div
            key={message.id}
            className={`mb-4 ${
              message.role === "assistant" ? "text-blue-600" : "text-gray-800"
            }`}
          >
            <div className="font-semibold mb-1">
              {message.role === "assistant" ? "Assistant" : "You"}
            </div>
            <div className="whitespace-pre-wrap">
              {message.role === "user" ? (
                // User messages - display parts
                message.parts.map((part, idx) =>
                  part.type === "text" ? (
                    <span key={idx}>{part.content}</span>
                  ) : null
                )
              ) : (
                // Assistant messages - use fallback for streaming
                <>
                  {message.parts.length > 0
                    ? message.parts.map((part, idx) => {
                        if (part.type === "thinking") {
                          return (
                            <div
                              key={idx}
                              className="text-sm text-gray-500 italic mb-2"
                            >
                              💭 Thinking: {part.content}
                            </div>
                          );
                        }
                        if (part.type === "text") {
                          return <span key={idx}>{part.content}</span>;
                        }
                        return null;
                      })
                    : getAssistantContent(
                        message,
                        index === lastAssistantIndex
                      )}
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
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
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { env } from "cloudflare:workers";
import Features from "@/components/Features";
import Hero from "@/components/Hero";

export const Route = createFileRoute("/")({
  loader: () => getData(),
  component: App,
});

const getData = createServerFn().handler(() => {
  console.log("bindings env", env);
  // Access bindings via env
  // For example: env.MY_KV, env.MY_BUCKET, env.AI, etc.
});

function App() {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-900 via-slate-800 to-slate-900">
      <Hero />
      <Features />
    </div>
  );
}

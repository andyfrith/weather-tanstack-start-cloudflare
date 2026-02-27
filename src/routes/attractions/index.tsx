import Attractions from "@/components/attractions/Attractions";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/attractions/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <Attractions />;
}

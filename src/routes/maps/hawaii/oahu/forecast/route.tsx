import { createFileRoute } from "@tanstack/react-router";
import ForecastMap from "@/components/maps/hawaii/oahu/forecast/ForecastMap";

export const Route = createFileRoute("/maps/hawaii/oahu/forecast")({
  component: RouteComponent,
});

function RouteComponent() {
  return <ForecastMap />;
}

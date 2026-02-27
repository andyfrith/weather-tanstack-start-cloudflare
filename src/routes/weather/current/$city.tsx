import { useSuspenseQuery } from "@tanstack/react-query";
import { ErrorComponent, createFileRoute } from "@tanstack/react-router";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { NotFound } from "@/components/NotFound";
import { weatherQueryOptions } from "@/utils/weather";

export const Route = createFileRoute("/weather/current/$city")({
  loader: async ({ context, params: { city } }) => {
    await context.queryClient.ensureQueryData(weatherQueryOptions(city));
  },
  errorComponent: WeatherErrorComponent,
  component: WeatherComponent,
  notFoundComponent: () => {
    return <NotFound>User not found</NotFound>;
  },
});

function WeatherErrorComponent({ error }: ErrorComponentProps) {
  return <ErrorComponent error={error} />;
}

function WeatherComponent() {
  const params = Route.useParams();
  const weatherQuery = useSuspenseQuery(weatherQueryOptions(params.city));
  const weather = weatherQuery.data;

  return (
    <div className="space-y-2">
      <h4 className="text-xl font-bold underline">{weather.location.name}</h4>
    </div>
  );
}

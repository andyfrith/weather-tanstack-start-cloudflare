import { useSuspenseQuery } from "@tanstack/react-query";
import { ErrorComponent, createFileRoute } from "@tanstack/react-router";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { NotFound } from "@/components/NotFound";
import { cityQueryOptions } from "@/utils/cities";

export const Route = createFileRoute("/cities/$id")({
  loader: async ({ context, params: { id } }) => {
    await context.queryClient.ensureQueryData(cityQueryOptions(id));
  },
  errorComponent: CityErrorComponent,
  component: CityComponent,
  notFoundComponent: () => {
    return <NotFound>City not found</NotFound>;
  },
});

function CityErrorComponent({ error }: ErrorComponentProps) {
  return <ErrorComponent error={error} />;
}

function CityComponent() {
  const params = Route.useParams();
  const cityQuery = useSuspenseQuery(cityQueryOptions(params.id));
  const city = cityQuery.data;

  return (
    <div className="space-y-2">
      <h4 className="text-xl font-bold underline text-white">{city.name}</h4>
    </div>
  );
}

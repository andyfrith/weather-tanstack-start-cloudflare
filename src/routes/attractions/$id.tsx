import { useSuspenseQuery } from "@tanstack/react-query";
import { ErrorComponent, createFileRoute } from "@tanstack/react-router";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { NotFound } from "@/components/NotFound";
import { attractionQueryOptions } from "@/utils/attractions";
import Attraction from "@/components/attractions/Attraction";

export const Route = createFileRoute("/attractions/$id")({
  loader: async ({ context, params: { id } }) => {
    await context.queryClient.ensureQueryData(attractionQueryOptions(id));
  },
  errorComponent: AttractionErrorComponent,
  component: AttractionComponent,
  notFoundComponent: () => {
    return <NotFound>Attraction not found</NotFound>;
  },
});

function AttractionErrorComponent({ error }: ErrorComponentProps) {
  return <ErrorComponent error={error} />;
}

function AttractionComponent() {
  const params = Route.useParams();
  const attractionQuery = useSuspenseQuery(attractionQueryOptions(params.id));
  const attraction = attractionQuery.data;

  return (
    <div className="space-y-2">
      <Attraction attraction={attraction} />
    </div>
  );
}

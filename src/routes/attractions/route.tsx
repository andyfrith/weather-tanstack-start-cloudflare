import { createFileRoute, Outlet } from "@tanstack/react-router";
import { attractionsQueryOptions } from "@/utils/attractions";

export const Route = createFileRoute("/attractions")({
  component: RouteComponent,
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(attractionsQueryOptions());
  },
});

function RouteComponent() {
  return <Outlet />;
}

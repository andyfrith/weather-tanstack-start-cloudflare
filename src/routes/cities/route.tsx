import { Outlet, createFileRoute } from "@tanstack/react-router";
import { citiesQueryOptions } from "@/utils/cities";

export const Route = createFileRoute("/cities")({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(citiesQueryOptions());
  },
  component: CitiesComponent,
});

function CitiesComponent() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <Outlet />
    </div>
  );
}

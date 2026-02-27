import { Link, createFileRoute } from "@tanstack/react-router";
import activities from "@/data/activities";

export const Route = createFileRoute("/activities/$activityId")({
  component: RouteComponent,
  loader: ({ params }) => {
    const activity = activities.find(
      (activity) => activity.id === +params.activityId
    );
    if (!activity) {
      throw new Error("Activity not found");
    }
    return activity;
  },
});

function RouteComponent() {
  const activity = Route.useLoaderData();

  return (
    <div className="relative min-h-screen flex items-center bg-black text-white p-5">
      <div className="relative z-10 w-[60%] bg-gray-900/60 backdrop-blur-md rounded-2xl p-8 border border-gray-800/50 shadow-xl">
        <Link
          to="/activities"
          className="inline-block mb-4 text-emerald-400 hover:text-emerald-300"
        >
          &larr; Back to all activities
        </Link>
        <h1 className="text-3xl font-bold mb-4">{activity.name}</h1>
        <p className="text-gray-300 mb-6">{activity.description}</p>
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-emerald-400">
            ${activity.price}
          </div>
          <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-lg transition-colors">
            Add to Cart
          </button>
        </div>
      </div>

      <div className="absolute top-0 right-0 w-[55%] h-full z-0">
        <div className="w-full h-full overflow-hidden rounded-2xl border-4 border-gray-800 shadow-2xl">
          <img
            src={activity.image}
            alt={activity.name}
            className="w-full h-full object-cover guitar-image"
          />
        </div>
      </div>
    </div>
  );
}

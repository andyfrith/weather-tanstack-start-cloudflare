import { createFileRoute } from "@tanstack/react-router";
import axios from "redaxios";
import type { City } from "@/utils/cities";

export const Route = createFileRoute("/api/cities/$id")({
  server: {
    handlers: {
      GET: async ({ request, params }) => {
        console.info(`Fetching cities by id=${params.id}... @`, request.url);
        try {
          const res = await axios.get<City>(
            "https://jsonplaceholder.typicode.com/users/" + params.id
          );
          return Response.json({
            id: res.data.id,
            name: res.data.name,
          });
        } catch (e) {
          console.error(e);
          return Response.json({ error: "City not found" }, { status: 404 });
        }
      },
    },
  },
});

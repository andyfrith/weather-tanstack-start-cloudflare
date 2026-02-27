import { createFileRoute } from "@tanstack/react-router";
import axios from "redaxios";
import type { City } from "@/utils/cities";

export const Route = createFileRoute("/api/cities")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        console.info("Fetching cities... @", request.url);
        const res = await axios.get<Array<City>>(
          "https://jsonplaceholder.typicode.com/users"
        );
        const list = res.data.slice(0, 10);
        return Response.json(list.map((c) => ({ id: c.id, name: c.name })));
      },
    },
  },
});

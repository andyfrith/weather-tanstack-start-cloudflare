import { createFileRoute } from "@tanstack/react-router";
import { json } from "@tanstack/react-start";
import { getCityPhotos } from "@/data/photos";

export const Route = createFileRoute("/demo/api/photos")({
  server: {
    handlers: {
      GET: () => json(getCityPhotos()),
    },
  },
});

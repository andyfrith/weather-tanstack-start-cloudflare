import { queryOptions } from "@tanstack/react-query";
import { Attraction } from "@/data/attractions";

const getAttractions = async (): Promise<Attraction[]> => {
  const response = await fetch("/attractions.json");
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  return response.json();
};

export const attractionsQueryOptions = () =>
  queryOptions({
    queryKey: ["attractions"],
    queryFn: async () => getAttractions(),
  });

export const attractionQueryOptions = (id: string) =>
  queryOptions({
    queryKey: ["attraction", id],
    queryFn: async () =>
      getAttractions().then(
        (attractions) =>
          attractions.find((attraction) => attraction.id === id) ??
          Promise.reject(new Error("Attraction not found"))
      ),
  });

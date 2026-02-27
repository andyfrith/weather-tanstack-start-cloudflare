import { queryOptions } from "@tanstack/react-query";
import axios from "redaxios";

export type City = {
  id: number;
  name: string;
};

export const DEPLOY_URL = "http://localhost:5173";

export const citiesQueryOptions = () =>
  queryOptions({
    queryKey: ["cities"],
    queryFn: () =>
      axios
        .get<Array<City>>(DEPLOY_URL + "/api/cities")
        .then((r) => r.data)
        .catch(() => {
          throw new Error("Failed to fetch cities");
        }),
  });

export const cityQueryOptions = (id: string) =>
  queryOptions({
    queryKey: ["cities", id],
    queryFn: () =>
      axios
        .get<City>(DEPLOY_URL + "/api/cities/" + id)
        .then((r) => r.data)
        .catch(() => {
          throw new Error("Failed to fetch city");
        }),
  });

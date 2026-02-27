import { attractionsQueryOptions } from "@/utils/attractions";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { Suspense } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export default function Attractions() {
  const { data: attractions } = useSuspenseQuery(attractionsQueryOptions());
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div>
        {attractions.map((attraction) => (
          <Card key={attraction.id}>
            <CardHeader>
              <CardTitle>{attraction.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{attraction.description}</p>
              <Link to="/attractions/$id" params={{ id: attraction.id }}>
                View
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </Suspense>
  );
}

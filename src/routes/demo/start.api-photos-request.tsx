import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { getCityPhotos } from "@/data/photos";

export const Route = createFileRoute("/demo/start/api-photos-request")({
  component: Home,
});

function Home() {
  const [photos, setPhotos] = useState<any>(null);

  useEffect(() => {
    getCityPhotos().then(setPhotos);
  }, []);

  if (!photos) {
    return <div>Loading...</div>;
  }

  return (
    <div
      className="flex items-center justify-center min-h-screen p-4 text-white"
      style={{
        backgroundColor: "#000",
        backgroundImage:
          "radial-gradient(ellipse 60% 60% at 0% 100%, #444 0%, #222 60%, #000 100%)",
      }}
    >
      <div className="w-full max-w-2xl p-8 rounded-xl backdrop-blur-md bg-black/50 shadow-xl border-8 border-black/10">
        <h1 className="text-2xl mb-4">Start API Request Demo - Photos List</h1>
        <ul className="mb-4 space-y-2">
          <li>{photos && JSON.stringify(photos, null, 2)}</li>
          {/* {photos["atlanta"].results.map((result) => (
            <li
              key={result.id}
              className="bg-white/10 border border-white/20 rounded-lg p-3 backdrop-blur-sm shadow-md"
            >
              <span className="text-lg text-white">
                {JSON.stringify(result, null, 2)}
              </span>
            </li>
          ))} */}
        </ul>
      </div>
    </div>
  );
}

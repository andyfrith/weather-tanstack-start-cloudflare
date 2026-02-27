import { type Location } from "@/data/attractions";

export default function Location({ location }: { location: Location }) {
  return (
    <div>
      <h1 className="text-lg font-bold">Address</h1>
      <h2>{location.name}</h2>
      <p>
        {location.address?.streetNumber} {location.address?.streetName}
      </p>
      <p>
        {location.address?.city}, {location.address?.state}{" "}
        {location.address?.postalCode}
      </p>
      {/* <p>{location.address?.country}</p> */}
      {/* <p>
        {location.latitude}, {location.longitude}
      </p> */}
      {/* <p>{location.timezone}</p> */}
      {/* <h1>{JSON.stringify(location)}</h1> */}
    </div>
  );
}

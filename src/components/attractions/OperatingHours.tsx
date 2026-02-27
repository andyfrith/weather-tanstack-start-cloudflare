export default function OperatingHours({
  operatingHours,
}: {
  operatingHours: Record<string, string>;
}) {
  return (
    <div>
      <h1 className="text-lg font-bold">Operating Hours</h1>
      {Object.entries(operatingHours).map(([key, value]) => (
        <div key={key}>
          <p>
            {key}: {value}
          </p>
        </div>
      ))}
      {/* <p>{JSON.stringify(operatingHours)}</p> */}
    </div>
  );
}

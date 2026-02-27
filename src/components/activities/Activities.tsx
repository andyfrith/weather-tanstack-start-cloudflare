import { Activity } from "@/data/attractions";

export default function Activities({ activities }: { activities: Activity[] }) {
  return (
    <div>
      <h1 className="text-lg font-bold">Activities</h1>
      {activities.map((activity) => (
        <div className="mb-4 last:mb-0" key={activity.id}>
          <h2 className="text-md font-bold">{activity.name}</h2>
          <p>{activity.description}</p>
          {/* <p>{activity.type}</p> */}
          <p>Duration: {activity.durationMinutes} minutes</p>
          <p>
            {activity.price
              ? `Price: $${activity.price}`
              : "Price: Contact for price information"}
          </p>
          {/* <p>{activity.currency}</p> */}
          <p>{activity.bookingUrl}</p>
          <p>{activity.attractionId}</p>
        </div>
      ))}
      {/* <p>{JSON.stringify(activities, null, 2)}</p> */}
    </div>
  );
}

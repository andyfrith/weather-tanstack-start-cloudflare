// import { Chat } from "@/components/chat/Chat";
import ActivitiesMap from "@/components/maps/hawaii/maui/activities/ActivitiesMap";
import { createFileRoute } from "@tanstack/react-router";
import { Chat } from "@/components/maps/hawaii/maui/activities/Chat";

export const Route = createFileRoute("/maps/hawaii/maui/activities")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <ActivitiesMap />
      {/* <Chat /> */}
    </>
  );
}

// import { Chat } from "@/components/chat/Chat";
import ViewportAnimationMap from "@/components/maps/cities/viewportAnimation/ViewportAnimationMap";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/maps/cities/viewportAnimation")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <ViewportAnimationMap />
    </>
  );
}

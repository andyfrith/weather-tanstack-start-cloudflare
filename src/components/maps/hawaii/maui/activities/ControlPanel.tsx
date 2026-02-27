import * as React from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ACTIVITIES from "@/data/activities";

function ControlPanel(props: {
  onSelectActivity: (activity: (typeof ACTIVITIES)[number]) => void;
}) {
  return (
    <div className="absolute p-4 top-30 right-10 max-w-320px bg-white shadow-lg p-12px margin-20px font-size-13px line-height-2 color-6b6b76 text-transform-uppercase outline-none">
      {/* <div className="absolute top-30 right-10 bg-white flex flex-col"> */}
      <Select onValueChange={(value) => props.onSelectActivity(value as any)}>
        <SelectTrigger className="w-full max-w-48">
          <SelectValue placeholder="Select an Activity" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Activities</SelectLabel>
            {ACTIVITIES.map((activity: any) => (
              <SelectItem key={activity.id} value={activity}>
                {activity.name}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}

export default React.memo(ControlPanel);

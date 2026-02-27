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
import { CITIES, type City } from "@/data/oahu/cities";

function ControlPanel(props: { onSelectCity: (city: City) => void }) {
  return (
    <div className="absolute p-4 top-30 right-10 max-w-320px bg-white shadow-lg p-12px margin-20px font-size-13px line-height-2 color-6b6b76 text-transform-uppercase outline-none">
      {/* <div className="absolute top-30 right-10 bg-white flex flex-col"> */}
      <Select onValueChange={(value) => props.onSelectCity(value as any)}>
        <SelectTrigger className="w-full max-w-48">
          <SelectValue placeholder="Select a City" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Cities</SelectLabel>
            {CITIES.map((city: any) => (
              <SelectItem key={city.city} value={city}>
                {city.city}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}

export default React.memo(ControlPanel);

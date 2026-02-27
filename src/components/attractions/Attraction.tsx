import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import type { Activity, Attraction } from "@/data/attractions";
import Map from "@/components/maps/Map";
import { Marker } from "@vis.gl/react-maplibre";
import Pin from "@/components/maps/Pin";
import Activities from "@/components/activities/Activities";
import Location from "@/components/location/Location";
// import Media from "@/components/media/Media";
import OperatingHours from "./OperatingHours";
// import Tags from "../tags/Tags";
// import Forecast from "../maps/hawaii/oahu/forecast/Forecast";
import IconsDisplay from "./IconsDisplay";
import { ActivityType, AttractionType } from "@/data/attractions";
import Forecast from "../maps/hawaii/oahu/forecast/Forecast";

export default function Attraction({ attraction }: { attraction: Attraction }) {
  return (
    <div className="flex flex-row gap-4 justify-evenly">
      <div className="m-4 flex flex-col gap-4 w-[60%]">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold">
              {attraction.name}
            </CardTitle>
            <IconsDisplay
              items={
                [
                  attraction.type.toLowerCase(),
                  ...(attraction.activities?.map((activity) =>
                    activity.type.toLowerCase()
                  ) || []),
                  ...(attraction.tags?.map((tag) => tag.toLowerCase()) ?? []),
                ] as Array<ActivityType | AttractionType | string>
              }
            />
          </CardHeader>
          <CardContent>
            <CardDescription>{attraction.description}</CardDescription>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <div className="h-[400px]">
              <Map
                initialViewState={{
                  latitude: attraction.location.latitude,
                  longitude: attraction.location.longitude,
                  zoom: 11,
                }}
              >
                <Marker
                  longitude={attraction.location.longitude}
                  latitude={attraction.location.latitude}
                  anchor="bottom"
                >
                  <Pin size={20} />
                </Marker>
              </Map>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            {attraction.activities && attraction.activities.length > 0 && (
              <Activities
                activities={attraction.activities as Array<Activity>}
              />
            )}
          </CardContent>
        </Card>
        <div className="flex flex-row gap-4">
          <Card className="grow">
            <CardContent>
              {/* {attraction.activities && attraction.activities.length > 0 && ( */}
              <Location location={attraction.location} />
              {/* )} */}
            </CardContent>
          </Card>
          {/* <Card>
          <CardContent>
            {attraction.media && attraction.media.length > 0 && (
              <Media media={attraction.media} />
            )}
          </CardContent>
        </Card> */}
          <Card className="grow">
            <CardContent>
              {attraction.operatingHours && (
                <OperatingHours operatingHours={attraction.operatingHours} />
              )}
            </CardContent>
          </Card>
        </div>
        {/* <Card>
          <CardContent>
            {attraction.tags && <Tags tags={attraction.tags} />}
          </CardContent>
        </Card> */}
        {/* <Card>
        <CardContent>
          <p>{JSON.stringify(attraction)}</p>
        </CardContent>
      </Card> */}
      </div>
      <div className="m-4 flex flex-col gap-4 grow">
        <Forecast
          title={`${attraction.name}`}
          description={`${attraction.location.latitude}, ${attraction.location.longitude}`}
          longitude={attraction.location.longitude}
          latitude={attraction.location.latitude}
        />
      </div>
    </div>
  );
}

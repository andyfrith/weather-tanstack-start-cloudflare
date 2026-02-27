import { useRef, useCallback, useMemo, useState } from "react";
import { Map, Marker, Popup, type MapRef } from "@vis.gl/react-maplibre";
import ControlPanel from "@/components/maps/hawaii/maui/activities/ControlPanel";
import Pin from "@/components/maps/hawaii/maui/activities/Pin";
import ACTIVITIES, { Activity } from "@/data/activities";

const initialViewState = {
  latitude: 20.77,
  longitude: -156.33,
  zoom: 10,
  bearing: 0,
  pitch: 0,
};

export default function ActivitiesMap() {
  const mapRef = useRef<MapRef>(null);
  const [popupInfo, setPopupInfo] = useState<Activity | null>(null);
  const [currentActivity, setCurrentActivity] = useState<Activity | null>(null);

  const onSelectActivity = useCallback((activity: Activity) => {
    setPopupInfo(null);
    setCurrentActivity(activity);
    mapRef.current?.flyTo({
      center: [activity.longitude, activity.latitude],
      duration: 1000,
    });
  }, []);

  const pins = useMemo(
    () =>
      ACTIVITIES.map((activity, index) => (
        <Marker
          key={`marker-${index}`}
          longitude={activity.longitude}
          latitude={activity.latitude}
          anchor="bottom"
          onClick={(e) => {
            // If we let the click event propagates to the map, it will immediately close the popup
            // with `closeOnClick: true`
            e.originalEvent.stopPropagation();
            setPopupInfo(activity);
          }}
        >
          <Pin />
        </Marker>
      )),
    []
  );

  return (
    <div id="map" className="w-screen h-screen">
      <Map
        ref={mapRef}
        initialViewState={initialViewState}
        mapStyle="https://basemaps.cartocdn.com/gl/positron-gl-style/style.json"
        onMoveEnd={() => setPopupInfo(currentActivity)}
      >
        {pins}
        {popupInfo && (
          <Popup
            anchor="top"
            longitude={Number(popupInfo.longitude)}
            latitude={Number(popupInfo.latitude)}
            onClose={() => setPopupInfo(null)}
          >
            <div>
              {popupInfo.name} |{" "}
              <a
                target="_new"
                href={`http://en.wikipedia.org/w/index.php?title=Special:Search&search=${popupInfo.city}, ${popupInfo.state}`}
              >
                Wikipedia
              </a>
            </div>
            <img width="100%" src={popupInfo.image} />
          </Popup>
        )}
      </Map>
      <ControlPanel onSelectActivity={onSelectActivity} />
    </div>
  );
}

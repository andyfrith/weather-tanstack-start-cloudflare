import { useRef, useCallback, useMemo, useState } from "react";
import { Map, Marker, Popup, type MapRef } from "@vis.gl/react-maplibre";
import ControlPanel from "@/components/maps/cities/viewportAnimation/ControlPanel";
import Pin from "@/components/maps/cities/viewportAnimation/Pin";
import CITIES from "@/data/cities.json";

const initialViewState = {
  latitude: 37.7751,
  longitude: -122.4193,
  zoom: 11,
  bearing: 0,
  pitch: 0,
};

export default function ViewportAnimationMap() {
  const mapRef = useRef<MapRef>(null);
  const [popupInfo, setPopupInfo] = useState(null);
  const [currentCity, setCurrentCity] = useState(null);

  const onSelectCity = useCallback(
    (city: { longitude: number; latitude: number }) => {
      setPopupInfo(null);
      setCurrentCity(city);
      mapRef.current?.flyTo({
        center: [city.longitude, city.latitude],
        duration: 8000,
      });
    },
    []
  );

  const pins = useMemo(
    () =>
      CITIES.map((city, index) => (
        <Marker
          key={`marker-${index}`}
          longitude={city.longitude}
          latitude={city.latitude}
          anchor="bottom"
          onClick={(e) => {
            // If we let the click event propagates to the map, it will immediately close the popup
            // with `closeOnClick: true`
            e.originalEvent.stopPropagation();
            setPopupInfo(city);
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
        onMoveEnd={() => setPopupInfo(currentCity)}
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
              {popupInfo.city}, {popupInfo.state} |{" "}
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
      <ControlPanel onSelectCity={onSelectCity} />
    </div>
  );
}

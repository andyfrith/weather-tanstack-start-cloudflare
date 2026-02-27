import { useCallback, useMemo, useRef, useState } from "react";
import { Map, MapRef, Marker, Popup } from "@vis.gl/react-maplibre";
import { CITIES, City } from "@/data/oahu/cities";
import Pin from "@/components/maps/hawaii/oahu/forecast/Pin";
import ControlPanel from "@/components/maps/hawaii/oahu/forecast/ControlPanel";
import Forecast from "@/components/maps/hawaii/oahu/forecast/Forecast";

const initialViewState = {
  latitude: 21.3935,
  longitude: -157.9564,
  zoom: 10,
  bearing: 0,
  pitch: 0,
};

export default function ForecastMap() {
  const mapRef = useRef<MapRef>(null);
  const [popupInfo, setPopupInfo] = useState<City | null>(null);
  const [currentCity, setCurrentCity] = useState<City | null>(null);

  const onSelectCity = useCallback((city: City) => {
    console.log("onSelectCity", city);
    setCurrentCity(city);
    setPopupInfo(null);

    mapRef.current?.flyTo({
      center: [city.longitude, city.latitude],
      duration: 1000,
      zoom: 12,
    });
  }, []);

  const pins = useMemo(
    () =>
      CITIES.map((city) => (
        <Marker
          key={`marker-${city.city}`}
          longitude={city.longitude}
          latitude={city.latitude}
          anchor="bottom"
          onClick={(e) => {
            e.originalEvent.stopPropagation();
            mapRef.current?.flyTo({
              center: [city.longitude, city.latitude],
              duration: 1000,
              zoom: 12,
            });
            setPopupInfo(city);
            setCurrentCity(city);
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
      >
        {pins}
        {/* {popupInfo && (
          <Popup
            longitude={popupInfo.longitude}
            latitude={popupInfo.latitude}
            closeButton={true}
          >
            <div>
              {popupInfo.city} |{" "}
              <a
                target="_new"
                href={`http://en.wikipedia.org/w/index.php?title=Special:Search&search=${popupInfo.city}, ${popupInfo.state}`}
              >
                Wikipedia
              </a>
            </div>
            <img width="100%" src={popupInfo.image} />
          </Popup>
        )} */}
      </Map>
      <ControlPanel onSelectCity={onSelectCity} />
      {currentCity && (
        <div className="absolute py-4 top-50 right-10 w-[450px] outline-none">
          <Forecast
            title={`${currentCity.city}, ${currentCity.state}`}
            description={`${currentCity.longitude}, ${currentCity.latitude}`}
            longitude={currentCity.longitude}
            latitude={currentCity.latitude}
          />
        </div>
      )}
    </div>
  );
}

import { Map as MapLibreMap } from "@vis.gl/react-maplibre";

export interface MapProps {
  latitude: number;
  longitude: number;
  zoom: number;
}

export default function Map({
  initialViewState,
  children,
}: {
  children?: React.ReactNode;
  initialViewState: MapProps;
}) {
  return (
    <div id="map" className="w-full h-full">
      <MapLibreMap
        style={{ width: "100%", height: "100%", borderRadius: "10px" }}
        initialViewState={{ ...initialViewState, bearing: 0, pitch: 0 }}
        mapStyle="https://basemaps.cartocdn.com/gl/positron-gl-style/style.json"
      >
        {children}
      </MapLibreMap>
    </div>
  );
}

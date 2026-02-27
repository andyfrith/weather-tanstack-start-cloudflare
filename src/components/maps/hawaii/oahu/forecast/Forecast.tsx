import { useQuery } from "@tanstack/react-query";
import { fiveDayForecastQueryOptions } from "@/utils/weather";
import * as dayjs from "dayjs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  abridgeWeatherForecastMiddleItem,
  type WeatherForecast,
} from "@/utils/weatherItems";

function Forecast({
  title,
  description,
  longitude,
  latitude,
}: {
  title: string;
  description: string;
  longitude: number;
  latitude: number;
}) {
  const weatherQuery = useQuery(
    fiveDayForecastQueryOptions({ lat: latitude, lon: longitude })
  );

  if (weatherQuery.isLoading)
    return (
      <div className="absolute p-4 top-50 right-10 w-320px h-320px bg-white shadow-lg p-12px margin-20px font-size-13px line-height-2 color-6b6b76 text-transform-uppercase outline-none">
        <div className="space-y-2">
          <h4 className="text-xl font-bold underline text-black">LOADING...</h4>
        </div>
      </div>
    );
  if (weatherQuery.isError)
    return (
      <div className="absolute p-4 top-50 right-10 max-w-320px bg-white shadow-lg p-12px margin-20px font-size-13px line-height-2 color-6b6b76 text-transform-uppercase outline-none">
        <div className="space-y-2">
          <h4 className="text-xl font-bold underline text-black">
            ERROR: {JSON.stringify(weatherQuery.error)}
          </h4>
        </div>
      </div>
    );

  return (
    // <div className="absolute p-4 top-50 right-10 w-[450px] shadow-lg p-12px margin-20px font-size-13px line-height-2 color-6b6b76 text-transform-uppercase outline-none">
    // <div className="absolute py-4 top-50 right-10 w-[450px] outline-none">
    // <div className="py-4 outline-none">
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-bold">{title}</CardTitle>
        <CardDescription className="text-sm text-gray-500">
          {description}
        </CardDescription>
      </CardHeader>

      <CardContent>
        {weatherQuery &&
          weatherQuery.data &&
          weatherQuery.data.list &&
          (weatherQuery.data as WeatherForecast).list.slice(0, 8).map((day) => (
            <div
              key={day.dt}
              className="flex justify-between items-center mb-0 border-b border-gray-200 pb-0 last:border-b-0"
            >
              <span>{dayjs.unix(day.dt).format("ddd DD h A")}</span>
              <span>
                {day.main.temp_max}&deg;/{day.main.temp_min}&deg;
              </span>
              <span>
                <img
                  src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
                  alt={day.weather[0].description}
                />
              </span>
              {/* <span>{day.weather[0].description}</span> */}

              <span>{day.main.humidity}%</span>
            </div>
          ))}
      </CardContent>
      {/* <CardContent>
          <div className="flex justify-between mb-4 border-b border-gray-200 pb-2">
            <span>Mon 10</span>
            <span>74&deg;/64&deg;</span>
            <span>Partly Cloudy</span>
            <span>50%</span>
          </div>
          <div className="flex justify-between mb-4 border-b border-gray-200 pb-2">
            <span>Mon 10</span>
            <span>74&deg;/64&deg;</span>
            <span>Partly Cloudy</span>
            <span>50%</span>
          </div>
          <div className="flex justify-between mb-4">
            <span>Mon 10</span>
            <span>74&deg;/64&deg;</span>
            <span>Partly Cloudy</span>
            <span>50%</span>
          </div>
        </CardContent> */}
    </Card>
    // </div>
  );
}

export default Forecast;

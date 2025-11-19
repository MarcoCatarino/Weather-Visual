import { useSuspenseQuery } from "@tanstack/react-query";

import { getWeather } from "../../services/api";

import Card from "./Card";

export default function AdditionalInfo() {
  const { data } = useSuspenseQuery({
    queryKey: ["weather"],
    queryFn: () => getWeather({ lat: 10, lon: 25 }),
  });

  return (
    <Card
      title="Additional Weather Info"
      childrenClassName="flex flex-col gap-8"
    >
      {rows.map(({ label, value }) => (
        <div key={value} className="flex justify-between">
          <span>{label}</span>

          <span>{data.current[value]}</span>
        </div>
      ))}
    </Card>
  );
}

const rows = [
  {
    label: "Cloudiness (%)",
    value: "clouds",
  },
  {
    label: "UV Index",
    value: "uvi",
  },
  {
    label: "Wind Direction",
    value: "wind_deg",
  },
  {
    label: "Pressure (hPa)",
    value: "pressure",
  },
  {
    label: "Sunrise",
    value: "sunrise",
  },
  {
    label: "Sunset",
    value: "sunset",
  },
];

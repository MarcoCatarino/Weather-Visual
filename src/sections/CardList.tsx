import { useQuery } from "@tanstack/react-query";

import Card from "../components/cards/Card";

import { getWeather } from "../services/api";

export default function CardList() {
  const { data } = useQuery({
    queryKey: ["weather"],
    queryFn: () => getWeather({ lat: 10, lon: 25 }),
  });

  return (
    <>
      <Card title="Current Weather">
        {JSON.stringify(data?.current.temp)}°F
      </Card>
    </>
  );
}

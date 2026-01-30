import { useQuery } from "@tanstack/react-query";
import { getMapMarkers } from "~/lib/api/methods";

export const useMarkers = () => {
  return useQuery({
    queryKey: ["map-markers"],
    queryFn: () => {
      return getMapMarkers();
    },
    refetchOnWindowFocus: false,
  });
};

"use client";

import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map,
} from "@vis.gl/react-google-maps";
import Link from "next/link";
import React, { useState } from "react";
import { buttonVariants } from "~/components/ui/button";
import { useMarkers } from "~/hooks/map";

type MapPageProps = {};

const MapPage: React.FC<MapPageProps> = ({}) => {
  const { data: markers } = useMarkers();
  const [activeMarker, setActiveMarker] = useState<number | null>(null); // To keep track of which marker is clicked

  const handleMarkerClick = (index: number) => {
    if (activeMarker === index) {
      setActiveMarker(null); // Close if the same marker is clicked again
    } else {
      setActiveMarker(index); // Set the active marker index
    }
  };

  return (
    <div className="w-full h-full">
      <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY as string}>
        <Map
          fullscreenControl={false}
          defaultZoom={17}
          mapId="VTzBUKX+sr8h/YPaPOhI5f9bxUnSAM5SGiaUvDrDBn8="
          defaultCenter={{ lat: 13.8477052, lng: -16.060853 }}
          mapTypeId={"satellite"}
          mapTypeControl={false}
        >
          {markers &&
            (markers as any[]).map((item, index) => (
              <React.Fragment key={index}>
                <AdvancedMarker
                  position={{
                    lat: item.lat,
                    lng: item.lon,
                  }}
                  onClick={() => handleMarkerClick(index)}
                />
                {activeMarker === index && (
                  <InfoWindow
                    className="p-0 m-0 h-fit"
                    position={{ lat: item.lat, lng: item.lon }}
                    onCloseClick={() => setActiveMarker(null)}
                  >
                    <div className="p-0 m-0">
                      <h2 className="text-lg font-semibold">
                        {item.firstName} {item.lastName}
                      </h2>
                      <p>{item.category.name || "No category available"}</p>
                      <Link
                        href={`/dashboard/businesses/${item.id}`}
                        className={buttonVariants({
                          className: "mt-2",
                        })}
                      >
                        Voir
                      </Link>
                    </div>
                  </InfoWindow>
                )}
              </React.Fragment>
            ))}
        </Map>
      </APIProvider>
    </div>
  );
};

export default MapPage;

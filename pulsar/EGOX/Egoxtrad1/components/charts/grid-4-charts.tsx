"use client";

import { useTranslations } from "next-intl";
import React from "react";
import { useStats } from "~/hooks/queries";
import { ActeursChartComponent } from "./acteurs-chart";
import { CollecteJJChartComponent } from "./collecte-jj-chart";
import { CollectesChartComponent } from "./collectes-chart";
import { CouvertureChartComponent } from "./couverture-chart";

type Grid4ChartsProps = {};

const Grid4Charts: React.FC<Grid4ChartsProps> = ({ }) => {
  const t = useTranslations("Dashboard");
  const { data: defaultStats } = useStats("DEFAULT");

  return (
    <>
      {defaultStats ? (
        <>
          <ActeursChartComponent
            stats={defaultStats}
            title={t("economicActors")}
          />
          <CollectesChartComponent
            stats={defaultStats}
            title={t("todaysCollections")}
          />
          <CouvertureChartComponent
            stats={defaultStats}
            title={t("dailyCoverageRate")}
          />
          <CollecteJJChartComponent
            stats={defaultStats}
            title={t("collectionDMinus1")}
          />
        </>
      ) : (
        Array(4)
          .fill(null)
          .map((_, i) => (
            <div
              key={i}
              className="h-52 animate-pulse w-full bg-primary/25 rounded-lg"
            ></div>
          ))
      )}
    </>
  );
};

export default Grid4Charts;

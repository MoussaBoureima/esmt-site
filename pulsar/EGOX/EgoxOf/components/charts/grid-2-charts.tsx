"use client";

import { useTranslations } from "next-intl";
import React from "react";
import { useStats } from "~/hooks/queries";
import { DailyChartComponent } from "./daily-chart";
import { WeeklyChartComponent } from "./weekly-chart";

type Grid4ChartsProps = {};

const Grid4Charts: React.FC<Grid4ChartsProps> = ({ }) => {
  const t = useTranslations("Dashboard");
  const { data: dailyStats } = useStats("DAILY");
  const { data: weeklyStats } = useStats("WEEKLY");

  // console.log("daily stats", dailyStats);
  // console.log("weekly stats", weeklyStats);

  return (
    <>
      {dailyStats && weeklyStats ? (
        <>
          <DailyChartComponent title={t("dailyStat")} stats={dailyStats} />
          <WeeklyChartComponent title={t("weeklyStat")} stats={weeklyStats} />
        </>
      ) : (
        Array(2)
          .fill(null)
          .map((_, i) => (
            <div
              key={i}
              className="h-96 animate-pulse w-full bg-primary/25 rounded-lg"
            ></div>
          ))
      )}
    </>
  );
};

export default Grid4Charts;

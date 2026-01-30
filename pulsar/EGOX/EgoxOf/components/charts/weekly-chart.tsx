"use client";

import { format } from "date-fns";
import { ArrowDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "~/components/ui/chart";
import { STATS } from "~/config/types";
import { formatPrice } from "~/lib/utils";

const chartConfig = {
  desktop: {
    label: "Collectes",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

type WeeklyChartComponentProps = {
  title: string;
  stats: STATS;
};

export function WeeklyChartComponent({
  title,
  stats,
}: WeeklyChartComponentProps) {
  const t = useTranslations("Charts");
  const chartData = Object.keys(stats.values)
    .map((day) => {
      return {
        day: format(new Date(day.split("[Etc/UTC]")[0]), "dd-MM-yyyy"),
        value: stats.values[day],
      };
    })
    .reverse();

  const maxValue = Math.max(...chartData.map((item) => item.value));
  const minValue = Math.min(...chartData.map((item) => item.value));

  return (
    <Card className="bg-white">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription className="grid grid-cols-3">
          <div>
            <h4>{t("target")}</h4>
            <span className="text-black">
              {formatPrice(stats.targetOfToday || 0)}
            </span>
          </div>
          <div>
            <h4>{t("today")}</h4>
            <div className="flex items-center text-black gap-1">
              <ArrowDown className="size-6 text-red-500" />
              <span>{formatPrice(stats.totalOfToday || 0)}</span>
            </div>
          </div>
          <div>
            <h4>{t("lastWeek")}</h4>
            <div className="flex items-center text-black gap-1">
              <ArrowDown className="size-4 text-red-500" />
              <span>{formatPrice(stats.totalOfYesterday || 0)}</span>
            </div>
          </div>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <AreaChart
            accessibilityLayer
            data={chartData}
            margin={{
              top: 10,
              right: 30,
              left: 0,
              bottom: 0,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              domain={[0, maxValue * 1.1]} // Add 10% padding to the top
              tickFormatter={(value) => formatPrice(value)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Area
              dataKey="value"
              type="monotone"
              fill="var(--color-desktop)"
              fillOpacity={0.4}
              stroke="var(--color-desktop)"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

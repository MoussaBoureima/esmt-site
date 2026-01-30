"use client";

import { format } from "date-fns";
import { ArrowDown, ArrowUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";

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
    label: "Desktop",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

type DailyChartComponentProps = {
  title: string;
  stats: STATS;
};

export function DailyChartComponent({
  title,
  stats,
}: DailyChartComponentProps) {
  const t = useTranslations("Charts");
  const chartData = Object.keys(stats.values)
    .map((day) => {
      return {
        day: format(new Date(day.split("[Etc/UTC]")[0]), "dd-MM-yyyy"),
        value: stats.values[day],
      };
    })
    .reverse();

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
            <h4>{t("yesterday")}</h4>
            <div className="flex items-center text-black gap-1">
              <ArrowUp className="size-4 6ext-green-500" />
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
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Area
              dataKey="value"
              type="natural"
              fill="var(--color-desktop)"
              fillOpacity={0.4}
              stroke="var(--color-desktop)"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
      {/* <CardFooter>
        <div className="flex w-full items-start gap-2 text-sm">
          <div className="grid gap-2">
            <div className="flex items-center gap-2 font-medium leading-none">
              Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
            </div>
            <div className="flex items-center gap-2 leading-none text-muted-foreground">
              January - June 2024
            </div>
          </div>
        </div>
      </CardFooter> */}
    </Card>
  );
}

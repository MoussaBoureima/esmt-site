"use client";

import { ChartSpline } from "lucide-react";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { ChartConfig } from "~/components/ui/chart";
import { STATS } from "~/config/types";

const chartData = [
  { couverture: 186 },
  { couverture: 305 },
  { couverture: 237 },
  { couverture: 73 },
  { couverture: 209 },
  { couverture: 214 },
];

const chartConfig = {
  couverture: {
    label: "couverture",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

type CouvertureChartComponentProps = {
  title: string;

  stats: STATS;
};

export function CouvertureChartComponent({
  title,
  stats,
}: CouvertureChartComponentProps) {
  return (
    <Card className="bg-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ChartSpline className="size-6" />
          <span>{title}</span>
        </CardTitle>
        <CardDescription className="text-4xl font-bold text-black">
          {stats.coverageRate}%
        </CardDescription>
      </CardHeader>
      {/* <CardContent className="h-32">
        <ChartContainer config={chartConfig} className="min-h-full h-32 w-full">
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Line
              dataKey="couverture"
              type="natural"
              stroke="var(--color-couverture)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent> */}
    </Card>
  );
}

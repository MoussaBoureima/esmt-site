"use client";

import { ChartPieIcon } from "@heroicons/react/24/outline";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { ChartConfig } from "~/components/ui/chart";
import { STATS } from "~/config/types";
import { formatPrice } from "~/lib/utils";

const chartData = [
  { collectes: 186 },
  { collectes: 305 },
  { collectes: 237 },
  { collectes: 73 },
  { collectes: 209 },
  { collectes: 214 },
];

const chartConfig = {
  collectes: {
    label: "collectes",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

type CollecteJJChartComponentProps = {
  title: string;
  stats: STATS;
};

export function CollecteJJChartComponent({
  title,
  stats,
}: CollecteJJChartComponentProps) {
  return (
    <Card className="bg-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ChartPieIcon className="size-6" />
          <span>{title}</span>
        </CardTitle>
        <CardDescription className="text-4xl font-bold text-black">
          {formatPrice(stats.totalOfYesterday)}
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
              dataKey="collectes"
              type="natural"
              stroke="var(--color-collectes)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent> */}
    </Card>
  );
}

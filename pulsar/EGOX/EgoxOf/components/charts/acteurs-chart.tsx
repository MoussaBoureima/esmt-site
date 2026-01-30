"use client";

import { UserGroupIcon } from "@heroicons/react/24/outline";
import { CartesianGrid, Line, LineChart } from "recharts";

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

const chartData = [
  { acteurs: 186 },
  { acteurs: 305 },
  { acteurs: 237 },
  { acteurs: 73 },
  { acteurs: 209 },
  { acteurs: 214 },
];

const chartConfig = {
  acteurs: {
    label: "acteurs",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

type ActeursComponentProps = {
  title: string;
  stats: STATS;
};

export function ActeursChartComponent({ title, stats }: ActeursComponentProps) {
  return (
    <Card className="bg-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <UserGroupIcon className="size-6" />
          <span>{title}</span>
        </CardTitle>
        <CardDescription className="text-4xl font-bold text-black">
          {stats.numberOfBusiness}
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

            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Line
              dataKey="acteurs"
              type="natural"
              stroke="var(--color-acteurs)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent> */}
    </Card>
  );
}

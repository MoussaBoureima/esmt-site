"use client";

import { BanknotesIcon } from "@heroicons/react/24/outline";
import { useTranslations } from "next-intl";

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

type CollectesChartComponentProps = {
  title: string;
  stats: STATS;
};

export function CollectesChartComponent({
  title,
  stats,
}: CollectesChartComponentProps) {
  const t = useTranslations("Charts");
  return (
    <Card className="bg-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BanknotesIcon className="size-6" />
          <span>{title} / {t("target")}</span>
        </CardTitle>
        <CardDescription className="text-4xl font-bold text-black">
          {formatPrice(stats.totalOfToday)} / {formatPrice(stats.targetOfToday)}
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

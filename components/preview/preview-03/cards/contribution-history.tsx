"use client";

import { Bar, BarChart, XAxis } from "recharts";

import { SkeuoButton } from "@/components/ui/skeuo/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/skeuo/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/skeuo/chart";
import {
  Item,
  ItemContent,
  ItemDescription,
} from "@/components/ui/skeuo/item";

const chartData = [
  { month: "Dec", amount: 800 },
  { month: "Jan", amount: 1100 },
  { month: "Feb", amount: 900 },
  { month: "Mar", amount: 1300 },
  { month: "Apr", amount: 750 },
  { month: "May", amount: 1400 },
];

const chartConfig = {
  amount: {
    label: "Contribution",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

export function ContributionHistory() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Contribution History</CardTitle>
        <CardDescription>Last 6 months of activity</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[200px] w-full rounded-lg">
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{ left: 0, right: 0, top: 8, bottom: 0 }}
          >
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={8}
              axisLine={false}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel className="min-w-40" />}
            />
            <Bar
              dataKey="amount"
              fill="var(--color-amount)"
              radius={[6, 6, 0, 0]}
              maxBarSize={40}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardContent>
        <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-2">
          <Item variant="muted" className="flex-col items-stretch">
            <ItemContent className="gap-1">
              <ItemDescription className="text-muted-foreground text-xs font-medium tracking-wider uppercase">
                Upcoming
              </ItemDescription>
              <span className="font-heading text-lg font-semibold">
                May 25, 2024
              </span>
              <span className="text-muted-foreground text-sm">
                $1,000 scheduled
              </span>
            </ItemContent>
          </Item>
          <Item variant="muted" className="flex-col items-stretch">
            <ItemContent className="gap-1">
              <ItemDescription className="text-muted-foreground text-xs font-medium tracking-wider uppercase">
                Auto-Save Plan
              </ItemDescription>
              <span className="font-heading text-lg font-semibold">
                Accelerated
              </span>
              <span className="text-muted-foreground text-sm">
                Recurring weekly
              </span>
            </ItemContent>
          </Item>
        </div>
      </CardContent>
      <CardFooter>
        <SkeuoButton className="w-full">View Full Report</SkeuoButton>
      </CardFooter>
    </Card>
  );
}

'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart';

const chartData = [
  { month: 'January', strainA: 4000, strainB: 2400 },
  { month: 'February', strainA: 3000, strainB: 1398 },
  { month: 'March', strainA: 2000, strainB: 9800 },
  { month: 'April', strainA: 2780, strainB: 3908 },
  { month: 'May', strainA: 1890, strainB: 4800 },
  { month: 'June', strainA: 2390, strainB: 3800 },
];

const chartConfig = {
  strainA: {
    label: 'Alpha-Boar 7',
    color: 'hsl(var(--primary))',
  },
  strainB: {
    label: 'Omega-Swine 3',
    color: 'hsl(var(--secondary))',
  },
} satisfies ChartConfig;

export function InventoryChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <BarChart accessibilityLayer data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis />
        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="strainA" fill="var(--color-strainA)" radius={4} />
        <Bar dataKey="strainB" fill="var(--color-strainB)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}

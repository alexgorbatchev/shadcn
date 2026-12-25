import { type ReactElement, useState } from "react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import { ArrowUpRightIcon, TrendingUpIcon } from "lucide-react";
import { Chart, ChartTooltip, ChartTooltipContent } from "../../../src/components/chart/Chart";
import { Badge } from "../../../src/components/Badge";
import { Card } from "../../../src/components/Card";
import { ToggleGroup, ToggleGroupItem } from "../../../src/components/ToggleGroup";

const REQUESTS = [
  253, 340, 218, 292, 226, 484, 397, 361, 524, 316, 249, 348, 330, 543, 410, 491, 783, 542, 617, 506, 371, 430, 598,
  509, 425, 644, 572, 530, 788, 714,
];
const PREVIOUS_MONTH = 11_645;

export function Activity(): ReactElement {
  const [range, setRange] = useState("30");
  const data = REQUESTS.map((requests, i) => ({ day: `Jun ${i + 1}`, requests })).slice(-Number(range));
  const total = data.reduce((sum, item) => sum + item.requests, 0);
  const previous = range === "30" ? PREVIOUS_MONTH : REQUESTS.slice(-14, -7).reduce((sum, count) => sum + count, 0);
  const growth = ((total / previous - 1) * 100).toFixed(1);
  return (
    <Card className="sample activity">
      <div className="row">
        <h3>
          <a href="components/data-display/chart/">
            API requests <ArrowUpRightIcon aria-hidden />
          </a>
        </h3>
        <ToggleGroup
          aria-label="Chart range"
          variant="outline"
          required
          spacing={0}
          value={[range]}
          onValueChange={([value]) => setRange(value)}
        >
          <ToggleGroupItem value="7">7d</ToggleGroupItem>
          <ToggleGroupItem value="30">30d</ToggleGroupItem>
        </ToggleGroup>
      </div>
      <div className="total">
        <strong>{total.toLocaleString("en-US")}</strong>
        <Badge variant="success">
          <TrendingUpIcon aria-hidden />+{growth}%
        </Badge>
      </div>
      <Chart
        height={156}
        role="region"
        aria-label={`Daily requests over ${range} days`}
        config={{ requests: { label: "Requests", color: "var(--primary)" } }}
      >
        <AreaChart data={data} margin={{ left: 10, right: 15, top: 8, bottom: 0 }}>
          <defs>
            <linearGradient id="requests-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.36} />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} strokeDasharray="3 4" stroke="var(--border)" />
          <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={10} minTickGap={22} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Area
            type="monotone"
            strokeWidth={2}
            stroke="var(--primary)"
            fill="url(#requests-fill)"
            dataKey="requests"
            isAnimationActive={false}
          />
        </AreaChart>
      </Chart>
    </Card>
  );
}

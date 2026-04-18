"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Funnel,
  FunnelChart,
  LabelList,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const gridStroke = "#E7E5E4";
const axisTick = { fill: "#78716C", fontSize: 11 };

export function RevenueTrendChart({ data }: { data: { date: string; amount: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
        <defs>
          <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0A6E4E" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#0A6E4E" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke={gridStroke} vertical={false} />
        <XAxis
          dataKey="date"
          tick={axisTick}
          tickFormatter={(v: string) => v.slice(5)}
          axisLine={{ stroke: gridStroke }}
          tickLine={false}
        />
        <YAxis
          tick={axisTick}
          tickFormatter={(v: number) => `${(v / 1_000_000).toFixed(0)}M`}
          axisLine={false}
          tickLine={false}
          width={45}
        />
        <Tooltip
          contentStyle={{ background: "#fff", border: "1px solid #E7E5E4", borderRadius: 6, fontSize: 12 }}
          formatter={(v: number) => [`GH₵${(v / 1_000_000).toFixed(2)}M`, "Daily total"]}
          labelFormatter={(l) => new Date(l).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })}
        />
        <Area type="monotone" dataKey="amount" stroke="#0A6E4E" strokeWidth={2} fill="url(#gradRevenue)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function StreamBreakdownChart({ data }: { data: { stream: string; ytd: number; colour: string }[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} layout="vertical" margin={{ top: 0, right: 30, left: 140, bottom: 0 }}>
        <CartesianGrid stroke={gridStroke} horizontal={false} />
        <XAxis
          type="number"
          tick={axisTick}
          tickFormatter={(v: number) => `${(v / 1_000_000_000).toFixed(1)}B`}
          axisLine={false}
          tickLine={false}
        />
        <YAxis type="category" dataKey="stream" tick={{ ...axisTick, fontSize: 12 }} axisLine={false} tickLine={false} width={140} />
        <Tooltip
          contentStyle={{ background: "#fff", border: "1px solid #E7E5E4", borderRadius: 6, fontSize: 12 }}
          formatter={(v: number) => [`GH₵${(v / 1_000_000_000).toFixed(2)}B`, "YTD"]}
        />
        <Bar dataKey="ytd" radius={[0, 4, 4, 0]}>
          {data.map((entry, i) => (
            <Cell key={i} fill={entry.colour} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function ComplianceFunnelChart({ data }: { data: { stage: string; count: number }[] }) {
  const max = data[0].count;
  return (
    <div className="space-y-2">
      {data.map((d, i) => {
        const pct = (d.count / max) * 100;
        const colours = ["#0A6E4E", "#0B8159", "#128566", "#179175", "#1FA083", "#27AE91", "#2FBC9F"];
        return (
          <div key={d.stage} className="group">
            <div className="flex items-center justify-between text-xs text-ink-600 mb-1">
              <span>{d.stage}</span>
              <span className="tabular-nums font-mono text-ink-900 font-medium">{d.count.toLocaleString()}</span>
            </div>
            <div className="h-7 bg-ink-100 rounded-md overflow-hidden">
              <div
                className="h-full transition-all group-hover:brightness-110 flex items-center justify-end px-2"
                style={{ width: `${pct}%`, background: colours[i] ?? "#2FBC9F" }}
              >
                <span className="text-[10px] font-mono text-white/90">{pct.toFixed(1)}%</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function MiniSparkline({ data }: { data: { date: string; amount: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={48}>
      <LineChart data={data}>
        <Line type="monotone" dataKey="amount" stroke="#0A6E4E" strokeWidth={1.5} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}

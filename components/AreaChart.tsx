"use client";

import { Area, AreaChart as RCAreaChart, CartesianGrid, Tooltip, XAxis, YAxis, ResponsiveContainer } from "recharts";

type Datum = { name: string; sales: number; leads: number };

export function AreaChart({ data }: { data: Datum[] }) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <RCAreaChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="oklch(0.488 0.243 264.376)" stopOpacity={0.4} />
              <stop offset="95%" stopColor="oklch(0.488 0.243 264.376)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="oklch(0.696 0.17 162.48)" stopOpacity={0.4} />
              <stop offset="95%" stopColor="oklch(0.696 0.17 162.48)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Area type="monotone" dataKey="sales" stroke="oklch(0.488 0.243 264.376)" fillOpacity={1} fill="url(#colorSales)" />
          <Area type="monotone" dataKey="leads" stroke="oklch(0.696 0.17 162.48)" fillOpacity={1} fill="url(#colorLeads)" />
        </RCAreaChart>
      </ResponsiveContainer>
    </div>
  );
}



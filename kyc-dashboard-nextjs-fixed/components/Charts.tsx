"use client";

import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, Legend } from "recharts";

export function KycBarChart({ data }: { data: { name: string; Individual: number; NonIndividual: number; }[] }) {
  return (
    <div className="card h-80">
      <div className="font-medium mb-2">Individual vs. Non-Individual (Today vs Yesterday)</div>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="Individual" />
          <Bar dataKey="NonIndividual" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function Donut({ data }: { data: { name: string; value: number; }[] }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  return (
    <div className="card h-80">
      <div className="font-medium mb-2">Solicited & Unsolicited</div>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={60} outerRadius={100} label>
            {data.map((_, idx) => <Cell key={idx} />)}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
      <div className="mt-2 text-sm text-gray-500">Total: {total}</div>
    </div>
  );
}

"use client";

import { PieChart, Pie, Cell, Legend, Tooltip } from "recharts";

const data = [
  { name: "Design", value: 35 },
  { name: "Development", value: 45 },
  { name: "Marketing", value: 20 },
];

const COLORS = ["#01F7F7", "#FF0A7A", "#00FFA3"];

export default function DonutChart() {
  return (
    <div className="glass p-4 rounded-2xl shadow-lg">
      <h3 className="text-lg text-cyberViolet font-semibold mb-2">Team Allocation</h3>
      <PieChart width={300} height={250}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={50}
          outerRadius={90}
          fill="#8884d8"
          paddingAngle={5}
          dataKey="value"
          label
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}

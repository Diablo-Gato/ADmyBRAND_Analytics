"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useEffect, useState } from "react";

const generateData = () => {
  const now = new Date();
  return Array.from({ length: 7 }, (_, i) => ({
    name: new Date(now.getTime() - (6 - i) * 86400000).toLocaleDateString(
      "en-US",
      {
        weekday: "short",
      }
    ),
    revenue: Math.floor(5000 + Math.random() * 5000),
  }));
};

export default function OverviewChart() {
  const [data, setData] = useState(generateData());

  useEffect(() => {
    const interval = setInterval(() => {
      setData(generateData());
    }, 5000); // updates every 5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass p-6 rounded-2xl shadow-glass h-96">
      <h2 className="text-xl font-semibold text-hyperPink mb-4">
        Revenue Trend
      </h2>
      <ResponsiveContainer width="100%" height="85%">
        <LineChart data={data}>
          <XAxis dataKey="name" stroke="#aaa" />
          <YAxis stroke="#aaa" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#01F7F7"
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

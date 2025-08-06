"use client";

import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function LiveLineChart() {
  const [data, setData] = useState([
    { time: "1s", value: 80 },
    { time: "2s", value: 90 },
    { time: "3s", value: 100 },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => {
        const nextVal = Math.floor(50 + Math.random() * 100);
        const next = [...prev.slice(1), { time: `${prev.length + 1}s`, value: nextVal }];
        return next;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass p-4 rounded-2xl shadow-md">
      <h3 className="text-hyperPink text-lg font-semibold mb-2">Live User Flow</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#01F7F7"
            strokeWidth={3}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

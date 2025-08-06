"use client";

import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const initialData = [
  { name: "A", value: 100 },
  { name: "B", value: 80 },
  { name: "C", value: 130 },
];

export default function LiveBarChart() {
  const [data, setData] = useState(initialData);

  useEffect(() => {
    const interval = setInterval(() => {
      const newData = data.map(item => ({
        ...item,
        value: Math.floor(Math.random() * 200 + 50),
      }));
      setData(newData);
    }, 3000); // updates every 3s

    return () => clearInterval(interval);
  }, [data]);

  return (
    <div className="glass p-4 rounded-xl">
      <h3 className="text-hyperPink font-semibold mb-2">Live Updates</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#00FFA3" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

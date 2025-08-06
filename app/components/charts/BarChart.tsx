"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const data = [
  { month: "Jan", users: 120 },
  { month: "Feb", users: 98 },
  { month: "Mar", users: 150 },
  { month: "Apr", users: 170 },
];

export default function CustomBarChart() {
  return (
    <div className="glass p-4 rounded-2xl">
      <h3 className="text-lg font-bold text-hyperPink mb-2">User Growth</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="users" fill="#A259FF" radius={[5, 5, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

"use client";

import React from "react";
import OverviewChart from "./components/charts/OverviewChart";
import DonutChart from "./components/charts/DonutChart";
import NewsFeed from "./components/NewsFeed";

export default function Home() {
  return (
    <main className="min-h-screen bg-midnight text-white font-futuristic px-4 md:px-10 py-6">
      <h1 className="text-3xl md:text-5xl font-bold text-neonBlue mb-8 text-center">
        🚀 Analytics Dashboard
      </h1>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Overview Cards */}
        <div className="glass p-6 rounded-2xl shadow-glow">
          <h2 className="text-xl font-semibold text-vividPurple">Revenue</h2>
          <p className="text-2xl mt-2 font-bold">$18,450</p>
          <span className="text-sm text-cyberViolet">+12% from last week</span>
        </div>

        <div className="glass p-6 rounded-2xl shadow-glow">
          <h2 className="text-xl font-semibold text-vividPurple">Users</h2>
          <p className="text-2xl mt-2 font-bold">4,321</p>
          <span className="text-sm text-cyberViolet">+8% new users</span>
        </div>

        <div className="glass p-6 rounded-2xl shadow-glow">
          <h2 className="text-xl font-semibold text-vividPurple">Conversions</h2>
          <p className="text-2xl mt-2 font-bold">1,102</p>
          <span className="text-sm text-cyberViolet">+5% this month</span>
        </div>

        <div className="glass p-6 rounded-2xl shadow-glow">
          <h2 className="text-xl font-semibold text-vividPurple">Growth</h2>
          <p className="text-2xl mt-2 font-bold">23.9%</p>
          <span className="text-sm text-cyberViolet">Steady upward trend</span>
        </div>
      </section>

      {/* Donut Chart Section */}
      <section className="flex justify-center mb-8">
        <DonutChart />
      </section>

      {/* Overview Chart Section */}
      <section className="glass p-6 rounded-2xl shadow-glow mt-6">
        <h2 className="text-xl font-semibold text-vividPurple mb-4">
          Revenue Overview
        </h2>
        <OverviewChart />
      </section>

      {/* News Feed Section */}
      <NewsFeed />
    </main>
  );
}

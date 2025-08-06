import DonutChart from "../components/charts/DonutChart";
import OverviewChart from "../components/charts/OverviewChart";

export default function ChartsPage() {
  return (
    <div className="p-4 space-y-8">
      <h1 className="text-3xl font-bold">Analytics Charts</h1>
      <DonutChart />
      <OverviewChart />
    </div>
  );
}

import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function KPICard({ title, value, delta, positive }: { title: string; value: number; delta: number; positive: boolean; }) {
  return (
    <div className="card">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="mt-2 flex items-end justify-between">
        <div className="text-2xl font-semibold">{value}</div>
        <div className={`badge ${positive ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300" : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"}`}>
          {positive ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
          <span>{delta}%</span>
        </div>
      </div>
    </div>
  );
}

"use client";

import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import KPICard from "@/components/KPICard";
import StatusCard from "@/components/StatusCard";
import { ProgressRow } from "@/components/Progress";
import { KycBarChart, Donut } from "@/components/Charts";
import { useEffect, useState } from "react";

type DashboardData = {
  totals: { newKyc: number; newKycDelta: number; modifiedKyc: number; modifiedKycDelta: number; };
  bar: { name: string; Individual: number; NonIndividual: number; }[];
  status: { initiated: number; underProcess: number; registered: number; validated: number; hold: number; docsPending: number; };
  categories: { individual: { RI: number; NRI: number; }, nonIndividual: { RI: number; NRI: number; } };
  donut: { name: string; value: number; }[];
  panStats: { solicitedWithImage: number; solicitedWithoutImage: number; receivedWithImage: number; receivedWithoutImage: number; };
};

export default function Page() {
  const [range, setRange] = useState<"today" | "month" | "custom">("today");
  const [view, setView] = useState<"all" | "individual" | "nonindividual">("all");
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<DashboardData | null>(null);
  const [customDate, setCustomDate] = useState<string>("");

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ range, view });
    fetch(`/api/dashboard?${params.toString()}`)
      .then(r => r.json())
      .then(setData)
      .finally(() => setLoading(false));
  }, [range, view]);

  return (
    <div className="min-h-screen">
      <div className="container-grid">
        <Sidebar />
        <main className="min-h-screen bg-gray-50 dark:bg-gray-950">
          <Navbar />
          <div className="p-4 space-y-4">
            {/* Tabs / Filters */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="card flex items-center gap-2">
                <button onClick={() => setRange("today")} className={`px-3 py-1.5 rounded-lg ${range==="today" ? "bg-indigo-600 text-white" : "bg-gray-100 dark:bg-gray-800"}`}>Today</button>
                <button onClick={() => setRange("month")} className={`px-3 py-1.5 rounded-lg ${range==="month" ? "bg-indigo-600 text-white" : "bg-gray-100 dark:bg-gray-800"}`}>This Month</button>
                <button onClick={() => setRange("custom")} className={`px-3 py-1.5 rounded-lg ${range==="custom" ? "bg-indigo-600 text-white" : "bg-gray-100 dark:bg-gray-800"}`}>Custom</button>
                {range === "custom" && (
                  <input type="date" value={customDate} onChange={(e)=>setCustomDate(e.target.value)} className="px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-800" />
                )}
              </div>
              <div className="card flex items-center gap-2">
                <button onClick={() => setView("all")} className={`px-3 py-1.5 rounded-lg ${view==="all" ? "bg-indigo-600 text-white" : "bg-gray-100 dark:bg-gray-800"}`}>All</button>
                <button onClick={() => setView("individual")} className={`px-3 py-1.5 rounded-lg ${view==="individual" ? "bg-indigo-600 text-white" : "bg-gray-100 dark:bg-gray-800"}`}>Individual</button>
                <button onClick={() => setView("nonindividual")} className={`px-3 py-1.5 rounded-lg ${view==="nonindividual" ? "bg-indigo-600 text-white" : "bg-gray-100 dark:bg-gray-800"}`}>Non-Individual</button>
              </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {loading || !data ? (
                <div className="card animate-pulse h-24" />
              ) : (
                <>
                  <KPICard title="New KYC" value={data.totals.newKyc} delta={data.totals.newKycDelta} positive />
                  <KPICard title="Modified KYC" value={data.totals.modifiedKyc} delta={data.totals.modifiedKycDelta} positive={false} />
                </>
              )}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2">
                {loading || !data ? <div className="card animate-pulse h-80" /> : <KycBarChart data={data.bar} />}
              </div>
              <div>
                {loading || !data ? <div className="card animate-pulse h-80" /> : <Donut data={data.donut} />}
              </div>
            </div>

            {/* Status Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {loading || !data ? (
                Array.from({length:6}).map((_,i)=><div key={i} className="card animate-pulse h-24" />)
              ) : (
                <>
                  <StatusCard label="KYC Initiated" value={data.status.initiated} />
                  <StatusCard label="Under Process" value={data.status.underProcess} />
                  <StatusCard label="Registered" value={data.status.registered} />
                  <StatusCard label="Validated" value={data.status.validated} />
                  <StatusCard label="Hold" value={data.status.hold} />
                  <StatusCard label="Docs Pending" value={data.status.docsPending} />
                </>
              )}
            </div>

            {/* Categories Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="card space-y-3">
                <div className="font-medium">Categories — Individual</div>
                {loading || !data ? <div className="h-16 card animate-pulse" /> : (
                  <>
                    <ProgressRow title="RI" value={data.categories.individual.RI} />
                    <ProgressRow title="NRI" value={data.categories.individual.NRI} />
                  </>
                )}
              </div>
              <div className="card space-y-3">
                <div className="font-medium">Categories — Non-Individual</div>
                {loading || !data ? <div className="h-16 card animate-pulse" /> : (
                  <>
                    <ProgressRow title="RI" value={data.categories.nonIndividual.RI} />
                    <ProgressRow title="NRI" value={data.categories.nonIndividual.NRI} />
                  </>
                )}
              </div>
            </div>

            {/* PAN & Data Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="card">
                <div className="font-medium mb-2">No. of PANs Solicited</div>
                {loading || !data ? <div className="h-20 animate-pulse" /> : (
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800">
                      <div className="text-xs text-gray-500">With image</div>
                      <div className="text-xl font-semibold">{data.panStats.solicitedWithImage}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800">
                      <div className="text-xs text-gray-500">Without image</div>
                      <div className="text-xl font-semibold">{data.panStats.solicitedWithoutImage}</div>
                    </div>
                  </div>
                )}
              </div>
              <div className="card">
                <div className="font-medium mb-2">Data Received</div>
                {loading || !data ? <div className="h-20 animate-pulse" /> : (
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800">
                      <div className="text-xs text-gray-500">With image</div>
                      <div className="text-xl font-semibold">{data.panStats.receivedWithImage}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800">
                      <div className="text-xs text-gray-500">Without image</div>
                      <div className="text-xl font-semibold">{data.panStats.receivedWithoutImage}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

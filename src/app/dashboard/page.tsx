"use client";

import { useState, useEffect, useMemo } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { sampleTechs, sampleJobTypes, sampleJobs, type Tech, type JobType, type Job } from "@/lib/sample-data";

type Tab = "overview" | "profitability" | "parts" | "labor" | "comebacks" | "bays" | "leaks";

function getJobType(id: string, jobTypes: JobType[]) {
  return jobTypes.find((jt) => jt.id === id);
}
function getTech(id: string, techs: Tech[]) {
  return techs.find((t) => t.id === id);
}
function fmt(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 0 });
}
function pct(n: number) {
  return (n * 100).toFixed(1) + "%";
}

function classifyJob(margin: number, volume: number, avgMargin: number, avgVolume: number) {
  if (margin >= avgMargin && volume >= avgVolume) return { label: "⭐ Star", color: "text-yellow-400", bg: "bg-yellow-500/10" };
  if (margin >= avgMargin && volume < avgVolume) return { label: "🧩 Puzzle", color: "text-purple-400", bg: "bg-purple-500/10" };
  if (margin < avgMargin && volume >= avgVolume) return { label: "🐄 Cash Cow", color: "text-blue-400", bg: "bg-blue-500/10" };
  return { label: "🐕 Dog", color: "text-red-400", bg: "bg-red-500/10" };
}

export default function DashboardPage() {
  const [tab, setTab] = useState<Tab>("overview");
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState("");
  const router = useRouter();

  const techs = sampleTechs;
  const jobTypes = sampleJobTypes;
  const jobs = sampleJobs;

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) {
        router.push("/auth");
      } else {
        setUserEmail(data.user.email || "");
        setLoading(false);
      }
    });
  }, [router]);

  // ===== COMPUTED ANALYTICS =====
  const analytics = useMemo(() => {
    // Job type profitability
    const jobTypeStats = jobTypes.map((jt) => {
      const jtJobs = jobs.filter((j) => j.jobTypeId === jt.id);
      const count = jtJobs.length;
      const totalRevenue = jtJobs.reduce((s, j) => s + j.laborCharged + j.partsRetail, 0);
      const totalPartsCost = jtJobs.reduce((s, j) => s + j.partsCost, 0);
      const totalLaborCost = jtJobs.reduce((s, j) => {
        const tech = getTech(j.techId, techs);
        return s + (tech ? tech.hourlyRate * j.laborHoursActual : 0);
      }, 0);
      const totalCost = totalPartsCost + totalLaborCost;
      const totalProfit = totalRevenue - totalCost;
      const margin = totalRevenue > 0 ? totalProfit / totalRevenue : 0;
      const avgRevenue = count > 0 ? totalRevenue / count : 0;
      return { ...jt, count, totalRevenue, totalProfit, margin, avgRevenue, totalPartsCost, totalLaborCost };
    }).filter((jt) => jt.count > 0);

    const avgMargin = jobTypeStats.reduce((s, j) => s + j.margin, 0) / jobTypeStats.length;
    const avgVolume = jobTypeStats.reduce((s, j) => s + j.count, 0) / jobTypeStats.length;

    // Parts markup by job
    const partsMarkup = jobs
      .filter((j) => j.partsCost > 0)
      .map((j) => ({
        ...j,
        jobType: getJobType(j.jobTypeId, jobTypes)!,
        tech: getTech(j.techId, techs)!,
        markup: ((j.partsRetail - j.partsCost) / j.partsCost) * 100,
      }));

    // Parts markup by tech
    const partsMarkupByTech = techs.map((t) => {
      const tJobs = partsMarkup.filter((j) => j.techId === t.id);
      const avgMarkup = tJobs.length > 0 ? tJobs.reduce((s, j) => s + j.markup, 0) / tJobs.length : 0;
      const minMarkup = tJobs.length > 0 ? Math.min(...tJobs.map((j) => j.markup)) : 0;
      const maxMarkup = tJobs.length > 0 ? Math.max(...tJobs.map((j) => j.markup)) : 0;
      return { ...t, avgMarkup, minMarkup, maxMarkup, jobCount: tJobs.length };
    });

    // Labor efficiency by tech
    const laborByTech = techs.map((t) => {
      const tJobs = jobs.filter((j) => j.techId === t.id);
      const totalBilled = tJobs.reduce((s, j) => s + j.laborHoursBilled, 0);
      const totalActual = tJobs.reduce((s, j) => s + j.laborHoursActual, 0);
      const efficiency = totalActual > 0 ? totalBilled / totalActual : 0;
      const totalLaborRevenue = tJobs.reduce((s, j) => s + j.laborCharged, 0);
      const totalLaborCost = totalActual * t.hourlyRate;
      const laborProfit = totalLaborRevenue - totalLaborCost;
      return { ...t, totalBilled, totalActual, efficiency, laborProfit, totalLaborRevenue, jobCount: tJobs.length };
    });

    // Comebacks
    const comebacks = jobs.filter((j) => j.isComeback);
    const comebacksByTech = techs.map((t) => {
      const tJobs = jobs.filter((j) => j.techId === t.id);
      const tComebacks = tJobs.filter((j) => j.isComeback);
      const rate = tJobs.length > 0 ? tComebacks.length / tJobs.length : 0;
      const comebackCost = tComebacks.reduce((s, j) => {
        const tech = getTech(j.techId, techs);
        return s + (tech ? tech.hourlyRate * j.laborHoursActual : 0);
      }, 0);
      return { ...t, comebackCount: tComebacks.length, totalJobs: tJobs.length, rate, comebackCost, comebacks: tComebacks };
    });

    // Bay utilization (assume 8 hours available per day, 4 days of data)
    const bays = [1, 2, 3, 4].map((bayNum) => {
      const bayJobs = jobs.filter((j) => j.bayNumber === bayNum);
      const totalHoursUsed = bayJobs.reduce((s, j) => s + j.bayHoursUsed, 0);
      const availableHours = 8 * 4; // 8 hrs × 4 days
      const utilization = totalHoursUsed / availableHours;
      const revenue = bayJobs.reduce((s, j) => s + j.laborCharged + j.partsRetail, 0);
      const revenuePerHour = totalHoursUsed > 0 ? revenue / totalHoursUsed : 0;
      return { bayNumber: bayNum, totalHoursUsed, availableHours, utilization, revenue, revenuePerHour, jobCount: bayJobs.length };
    });

    // Revenue leaks
    const laborInefficiencyLeak = laborByTech.reduce((s, t) => {
      const lostHours = Math.max(0, t.totalActual - t.totalBilled);
      return s + lostHours * t.hourlyRate * 2.5; // opportunity cost multiplier
    }, 0);

    const partsUnderpricingLeak = partsMarkup.reduce((s, j) => {
      const benchmark = j.jobType.benchmarkPartsMarkup;
      if (benchmark > 0 && j.markup < benchmark) {
        const shouldBe = j.partsCost * (1 + benchmark / 100);
        return s + (shouldBe - j.partsRetail);
      }
      return s;
    }, 0);

    const comebackLeak = comebacks.reduce((s, j) => {
      const tech = getTech(j.techId, techs);
      return s + (tech ? tech.hourlyRate * j.laborHoursActual * 2 : 0) + j.partsCost;
    }, 0);

    const idleBayLeak = bays.reduce((s, b) => {
      const idleHours = b.availableHours - b.totalHoursUsed;
      return s + idleHours * 80; // avg revenue per bay hour
    }, 0);

    const totalAnnualLeak = (laborInefficiencyLeak + partsUnderpricingLeak + comebackLeak + idleBayLeak) * (365 / 4); // annualize from 4 days

    // Shop Health Score
    const totalRevenue = jobs.reduce((s, j) => s + j.laborCharged + j.partsRetail, 0);
    const totalCost = jobs.reduce((s, j) => {
      const tech = getTech(j.techId, techs);
      return s + j.partsCost + (tech ? tech.hourlyRate * j.laborHoursActual : 0);
    }, 0);
    const overallMargin = totalRevenue > 0 ? (totalRevenue - totalCost) / totalRevenue : 0;
    const avgEfficiency = laborByTech.reduce((s, t) => s + t.efficiency, 0) / laborByTech.length;
    const comebackRate = comebacks.length / jobs.length;
    const avgBayUtil = bays.reduce((s, b) => s + b.utilization, 0) / bays.length;
    const avgPartsMarkupAll = partsMarkup.length > 0 ? partsMarkup.reduce((s, j) => s + j.markup, 0) / partsMarkup.length : 0;

    const healthScore = Math.round(
      Math.min(100,
        (overallMargin > 0.4 ? 25 : overallMargin * 62.5) +
        (avgEfficiency > 1 ? 25 : avgEfficiency * 25) +
        (comebackRate < 0.05 ? 25 : Math.max(0, (0.2 - comebackRate) / 0.15 * 25)) +
        (avgBayUtil > 0.8 ? 25 : avgBayUtil * 31.25)
      )
    );
    const healthGrade = healthScore >= 90 ? "A" : healthScore >= 80 ? "B" : healthScore >= 70 ? "C" : healthScore >= 60 ? "D" : "F";

    return {
      jobTypeStats, avgMargin, avgVolume,
      partsMarkup, partsMarkupByTech,
      laborByTech,
      comebacks, comebacksByTech,
      bays,
      leaks: { laborInefficiencyLeak, partsUnderpricingLeak, comebackLeak, idleBayLeak, totalAnnualLeak },
      totals: { totalRevenue, totalCost, overallMargin, avgEfficiency, comebackRate, avgBayUtil, avgPartsMarkupAll },
      health: { score: healthScore, grade: healthGrade },
    };
  }, [jobs, jobTypes, techs]);

  const tabs: { key: Tab; label: string; icon: string }[] = [
    { key: "overview", label: "Overview", icon: "📊" },
    { key: "profitability", label: "Job Profitability", icon: "💰" },
    { key: "parts", label: "Parts Markup", icon: "🔧" },
    { key: "labor", label: "Labor Efficiency", icon: "⏱️" },
    { key: "comebacks", label: "Comebacks", icon: "🔄" },
    { key: "bays", label: "Bay Utilization", icon: "🏗️" },
    { key: "leaks", label: "Revenue Leaks", icon: "💸" },
  ];

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><div className="text-gray-500">Loading...</div></div>;
  }

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-amber-400">🔧 ShopProfit</h1>
            <p className="text-xs text-gray-500">Sample data — add your own jobs to see real insights</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">{userEmail}</span>
            <button
              onClick={async () => { await supabase.auth.signOut(); router.push("/"); }}
              className="text-sm text-gray-500 hover:text-red-400 transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Tab Navigation */}
        <div className="flex gap-1 overflow-x-auto mb-6 pb-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                tab === t.key
                  ? "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                  : "text-gray-500 hover:text-gray-300 hover:bg-gray-800/50"
              }`}
            >
              <span>{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>

        {/* ===== OVERVIEW TAB ===== */}
        {tab === "overview" && (
          <div className="space-y-6">
            {/* Health Score */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center">
                <div className="text-sm text-gray-500 mb-2">Shop Health Score</div>
                <div className={`text-6xl font-bold ${analytics.health.score >= 80 ? "text-green-400" : analytics.health.score >= 60 ? "text-amber-400" : "text-red-400"}`}>
                  {analytics.health.grade}
                </div>
                <div className="text-2xl font-semibold text-gray-300 mt-1">{analytics.health.score}/100</div>
                <div className="w-full bg-gray-800 rounded-full h-3 mt-4">
                  <div
                    className={`h-3 rounded-full ${analytics.health.score >= 80 ? "bg-green-500" : analytics.health.score >= 60 ? "bg-amber-500" : "bg-red-500"}`}
                    style={{ width: `${analytics.health.score}%` }}
                  />
                </div>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                <div className="text-sm text-gray-500 mb-4">Key Metrics (4-day sample)</div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total Revenue</span>
                    <span className="font-semibold text-green-400">{fmt(analytics.totals.totalRevenue)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Overall Margin</span>
                    <span className="font-semibold">{pct(analytics.totals.overallMargin)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Avg Labor Efficiency</span>
                    <span className={`font-semibold ${analytics.totals.avgEfficiency >= 0.9 ? "text-green-400" : analytics.totals.avgEfficiency >= 0.7 ? "text-amber-400" : "text-red-400"}`}>
                      {pct(analytics.totals.avgEfficiency)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Comeback Rate</span>
                    <span className={`font-semibold ${analytics.totals.comebackRate <= 0.05 ? "text-green-400" : analytics.totals.comebackRate <= 0.1 ? "text-amber-400" : "text-red-400"}`}>
                      {pct(analytics.totals.comebackRate)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Avg Bay Utilization</span>
                    <span className="font-semibold">{pct(analytics.totals.avgBayUtil)}</span>
                  </div>
                </div>
              </div>
              <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-6">
                <div className="text-sm text-red-400 mb-2">⚠️ Estimated Annual Revenue Leak</div>
                <div className="text-4xl font-bold text-red-400">{fmt(analytics.leaks.totalAnnualLeak)}</div>
                <div className="text-sm text-gray-500 mt-2">Projected from 4 days of data</div>
                <button
                  onClick={() => setTab("leaks")}
                  className="mt-4 text-sm text-red-400 hover:text-red-300 underline"
                >
                  View Breakdown →
                </button>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <div className="text-sm text-gray-500">Total Jobs</div>
                <div className="text-2xl font-bold">{jobs.length}</div>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <div className="text-sm text-gray-500">Technicians</div>
                <div className="text-2xl font-bold">{techs.length}</div>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <div className="text-sm text-gray-500">Avg Parts Markup</div>
                <div className="text-2xl font-bold">{analytics.totals.avgPartsMarkupAll.toFixed(0)}%</div>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <div className="text-sm text-gray-500">Comebacks</div>
                <div className="text-2xl font-bold text-red-400">{analytics.comebacks.length}</div>
              </div>
            </div>
          </div>
        )}

        {/* ===== JOB PROFITABILITY MATRIX ===== */}
        {tab === "profitability" && (
          <div className="space-y-6">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-1">Job Profitability Matrix (BCG)</h2>
              <p className="text-sm text-gray-500 mb-4">Every job type classified by profit margin × volume. Focus on Stars, grow Puzzles, optimize Cash Cows, reconsider Dogs.</p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-800">
                      <th className="text-left py-2 px-3 text-gray-400">Job Type</th>
                      <th className="text-left py-2 px-3 text-gray-400">Class</th>
                      <th className="text-right py-2 px-3 text-gray-400">Jobs</th>
                      <th className="text-right py-2 px-3 text-gray-400">Revenue</th>
                      <th className="text-right py-2 px-3 text-gray-400">Profit</th>
                      <th className="text-right py-2 px-3 text-gray-400">Margin</th>
                      <th className="text-right py-2 px-3 text-gray-400">Avg/Job</th>
                    </tr>
                  </thead>
                  <tbody>
                    {analytics.jobTypeStats
                      .sort((a, b) => b.totalProfit - a.totalProfit)
                      .map((jt) => {
                        const cls = classifyJob(jt.margin, jt.count, analytics.avgMargin, analytics.avgVolume);
                        return (
                          <tr key={jt.id} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                            <td className="py-2 px-3 font-medium">{jt.name}</td>
                            <td className={`py-2 px-3 ${cls.color}`}>
                              <span className={`${cls.bg} px-2 py-0.5 rounded text-xs`}>{cls.label}</span>
                            </td>
                            <td className="py-2 px-3 text-right">{jt.count}</td>
                            <td className="py-2 px-3 text-right">{fmt(jt.totalRevenue)}</td>
                            <td className={`py-2 px-3 text-right font-medium ${jt.totalProfit >= 0 ? "text-green-400" : "text-red-400"}`}>
                              {fmt(jt.totalProfit)}
                            </td>
                            <td className={`py-2 px-3 text-right ${jt.margin >= 0.4 ? "text-green-400" : jt.margin >= 0.2 ? "text-amber-400" : "text-red-400"}`}>
                              {pct(jt.margin)}
                            </td>
                            <td className="py-2 px-3 text-right text-gray-400">{fmt(jt.avgRevenue)}</td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>
            {/* Matrix Legend */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "⭐ Stars", desc: "High margin + high volume. Protect and promote these.", bg: "bg-yellow-500/10", border: "border-yellow-500/20" },
                { label: "🧩 Puzzles", desc: "High margin but low volume. Market these to grow volume.", bg: "bg-purple-500/10", border: "border-purple-500/20" },
                { label: "🐄 Cash Cows", desc: "High volume, lower margin. Optimize pricing and efficiency.", bg: "bg-blue-500/10", border: "border-blue-500/20" },
                { label: "🐕 Dogs", desc: "Low margin + low volume. Consider dropping or repricing.", bg: "bg-red-500/10", border: "border-red-500/20" },
              ].map((c) => (
                <div key={c.label} className={`${c.bg} border ${c.border} rounded-xl p-4`}>
                  <div className="font-medium text-sm mb-1">{c.label}</div>
                  <div className="text-xs text-gray-400">{c.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===== PARTS MARKUP ANALYZER ===== */}
        {tab === "parts" && (
          <div className="space-y-6">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-1">Parts Markup by Technician</h2>
              <p className="text-sm text-gray-500 mb-4">Inconsistent markup across techs = money left on the table. Benchmark varies by part category.</p>
              <div className="space-y-4">
                {analytics.partsMarkupByTech.map((t) => (
                  <div key={t.id} className="bg-gray-950 border border-gray-800 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-medium">{t.name}</div>
                      <div className={`text-lg font-bold ${t.avgMarkup >= 120 ? "text-green-400" : t.avgMarkup >= 80 ? "text-amber-400" : "text-red-400"}`}>
                        Avg: {t.avgMarkup.toFixed(0)}%
                      </div>
                    </div>
                    <div className="flex gap-6 text-sm text-gray-400">
                      <span>Min: {t.minMarkup.toFixed(0)}%</span>
                      <span>Max: {t.maxMarkup.toFixed(0)}%</span>
                      <span>Jobs w/ parts: {t.jobCount}</span>
                      <span className={t.maxMarkup - t.minMarkup > 80 ? "text-red-400" : "text-gray-500"}>
                        Spread: {(t.maxMarkup - t.minMarkup).toFixed(0)}pp {t.maxMarkup - t.minMarkup > 80 ? "⚠️ Wide" : ""}
                      </span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-2 mt-3">
                      <div
                        className={`h-2 rounded-full ${t.avgMarkup >= 120 ? "bg-green-500" : t.avgMarkup >= 80 ? "bg-amber-500" : "bg-red-500"}`}
                        style={{ width: `${Math.min(100, t.avgMarkup / 2.5)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-1">Parts Markup by Job</h2>
              <p className="text-sm text-gray-500 mb-4">Individual job detail — flags jobs where markup is significantly below benchmark.</p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-800">
                      <th className="text-left py-2 px-3 text-gray-400">Job Type</th>
                      <th className="text-left py-2 px-3 text-gray-400">Tech</th>
                      <th className="text-right py-2 px-3 text-gray-400">Parts Cost</th>
                      <th className="text-right py-2 px-3 text-gray-400">Parts Retail</th>
                      <th className="text-right py-2 px-3 text-gray-400">Markup</th>
                      <th className="text-right py-2 px-3 text-gray-400">Benchmark</th>
                      <th className="text-right py-2 px-3 text-gray-400">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {analytics.partsMarkup
                      .sort((a, b) => a.markup - b.markup)
                      .map((j) => {
                        const benchmark = j.jobType.benchmarkPartsMarkup;
                        const underpriced = benchmark > 0 && j.markup < benchmark * 0.8;
                        return (
                          <tr key={j.id} className={`border-b border-gray-800/50 ${underpriced ? "bg-red-500/5" : ""}`}>
                            <td className="py-2 px-3">{j.jobType.name}</td>
                            <td className="py-2 px-3 text-gray-400">{j.tech.name}</td>
                            <td className="py-2 px-3 text-right">{fmt(j.partsCost)}</td>
                            <td className="py-2 px-3 text-right">{fmt(j.partsRetail)}</td>
                            <td className={`py-2 px-3 text-right font-medium ${j.markup >= benchmark ? "text-green-400" : j.markup >= benchmark * 0.8 ? "text-amber-400" : "text-red-400"}`}>
                              {j.markup.toFixed(0)}%
                            </td>
                            <td className="py-2 px-3 text-right text-gray-500">{benchmark}%</td>
                            <td className="py-2 px-3 text-right">
                              {underpriced ? <span className="text-red-400 text-xs">⚠️ Underpriced</span> : <span className="text-green-400 text-xs">✓ OK</span>}
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ===== LABOR EFFICIENCY ===== */}
        {tab === "labor" && (
          <div className="space-y-6">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-1">Labor Efficiency by Technician</h2>
              <p className="text-sm text-gray-500 mb-4">
                Billed hours ÷ actual hours. Over 100% = tech beats flat rate. Under 100% = you&apos;re paying for unbilled time.
                Industry average: 70%. Top shops hit 110%+.
              </p>
              <div className="space-y-4">
                {analytics.laborByTech
                  .sort((a, b) => b.efficiency - a.efficiency)
                  .map((t) => (
                  <div key={t.id} className="bg-gray-950 border border-gray-800 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="font-medium">{t.name}</div>
                        <div className="text-xs text-gray-500">{t.jobCount} jobs</div>
                      </div>
                      <div className={`text-2xl font-bold ${t.efficiency >= 1 ? "text-green-400" : t.efficiency >= 0.8 ? "text-amber-400" : "text-red-400"}`}>
                        {pct(t.efficiency)}
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-4 text-sm">
                      <div>
                        <div className="text-gray-500">Billed Hours</div>
                        <div className="font-medium">{t.totalBilled.toFixed(1)}h</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Actual Hours</div>
                        <div className="font-medium">{t.totalActual.toFixed(1)}h</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Labor Revenue</div>
                        <div className="font-medium">{fmt(t.totalLaborRevenue)}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Labor Profit</div>
                        <div className={`font-medium ${t.laborProfit >= 0 ? "text-green-400" : "text-red-400"}`}>
                          {fmt(t.laborProfit)}
                        </div>
                      </div>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-3 mt-3">
                      <div
                        className={`h-3 rounded-full ${t.efficiency >= 1 ? "bg-green-500" : t.efficiency >= 0.8 ? "bg-amber-500" : "bg-red-500"}`}
                        style={{ width: `${Math.min(100, t.efficiency * 80)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ===== COMEBACKS ===== */}
        {tab === "comebacks" && (
          <div className="space-y-6">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-1">Comeback & Warranty Tracker</h2>
              <p className="text-sm text-gray-500 mb-4">
                Comebacks cost you twice: rework labor + lost bay time + customer trust. Industry target: under 3%. Above 5% needs immediate attention.
              </p>
              <div className="space-y-4">
                {analytics.comebacksByTech.map((t) => (
                  <div key={t.id} className={`bg-gray-950 border rounded-lg p-4 ${t.rate > 0.1 ? "border-red-500/30" : "border-gray-800"}`}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-medium">{t.name}</div>
                      <div className="flex items-center gap-4">
                        <span className={`text-lg font-bold ${t.rate <= 0.03 ? "text-green-400" : t.rate <= 0.1 ? "text-amber-400" : "text-red-400"}`}>
                          {pct(t.rate)} comeback rate
                        </span>
                        <span className="text-sm text-gray-500">
                          {t.comebackCount}/{t.totalJobs} jobs
                        </span>
                      </div>
                    </div>
                    {t.comebacks.length > 0 && (
                      <div className="mt-3 space-y-2">
                        {t.comebacks.map((c) => {
                          const jt = getJobType(c.jobTypeId, jobTypes);
                          return (
                            <div key={c.id} className="bg-red-500/5 border border-red-500/10 rounded px-3 py-2 text-sm flex justify-between">
                              <span>{jt?.name} — {c.comebackReason}</span>
                              <span className="text-red-400">Est. cost: {fmt(getTech(c.techId, techs)!.hourlyRate * c.laborHoursActual * 2)}</span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                    {t.comebackCount === 0 && (
                      <div className="text-sm text-green-400 mt-1">✓ No comebacks in this period</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ===== BAY UTILIZATION ===== */}
        {tab === "bays" && (
          <div className="space-y-6">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-1">Bay Utilization Intelligence</h2>
              <p className="text-sm text-gray-500 mb-4">
                Revenue per bay per day. Target: 80%+ utilization. Every idle bay-hour is ~$80 in lost potential revenue.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {analytics.bays.map((b) => (
                  <div key={b.bayNumber} className="bg-gray-950 border border-gray-800 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-lg font-medium">Bay {b.bayNumber}</div>
                      <div className={`text-2xl font-bold ${b.utilization >= 0.8 ? "text-green-400" : b.utilization >= 0.5 ? "text-amber-400" : "text-red-400"}`}>
                        {pct(b.utilization)}
                      </div>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-4 mb-3">
                      <div
                        className={`h-4 rounded-full ${b.utilization >= 0.8 ? "bg-green-500" : b.utilization >= 0.5 ? "bg-amber-500" : "bg-red-500"}`}
                        style={{ width: `${b.utilization * 100}%` }}
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-sm">
                      <div>
                        <div className="text-gray-500">Hours Used</div>
                        <div className="font-medium">{b.totalHoursUsed.toFixed(1)}h / {b.availableHours}h</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Revenue</div>
                        <div className="font-medium text-green-400">{fmt(b.revenue)}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Rev/Hour</div>
                        <div className="font-medium">{fmt(b.revenuePerHour)}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ===== REVENUE LEAK CALCULATOR ===== */}
        {tab === "leaks" && (
          <div className="space-y-6">
            <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-6 text-center">
              <div className="text-sm text-red-400 mb-2">Estimated Annual Revenue Leak</div>
              <div className="text-5xl font-bold text-red-400 mb-2">{fmt(analytics.leaks.totalAnnualLeak)}</div>
              <div className="text-gray-500">Projected from 4 days of sample data across 4 leak sources</div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">⏱️</span>
                  <h3 className="font-semibold">Labor Inefficiency</h3>
                </div>
                <div className="text-2xl font-bold text-red-400 mb-1">
                  {fmt(analytics.leaks.laborInefficiencyLeak * (365 / 4))}/yr
                </div>
                <p className="text-sm text-gray-500">
                  Unbilled tech hours × opportunity cost. When a tech takes 2.5 hours on a 1.5-hour flat-rate job, 
                  that extra hour isn&apos;t just lost labor — it&apos;s a lost bay-hour of revenue.
                </p>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">🔧</span>
                  <h3 className="font-semibold">Parts Underpricing</h3>
                </div>
                <div className="text-2xl font-bold text-red-400 mb-1">
                  {fmt(analytics.leaks.partsUnderpricingLeak * (365 / 4))}/yr
                </div>
                <p className="text-sm text-gray-500">
                  Jobs where parts markup is below industry benchmark. A battery at 66% markup vs 68% benchmark 
                  might look close, but across hundreds of jobs, the gap adds up.
                </p>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">🔄</span>
                  <h3 className="font-semibold">Comeback Costs</h3>
                </div>
                <div className="text-2xl font-bold text-red-400 mb-1">
                  {fmt(analytics.leaks.comebackLeak * (365 / 4))}/yr
                </div>
                <p className="text-sm text-gray-500">
                  Double-labor on rework + parts re-use risk. A comeback doesn&apos;t just cost the redo — 
                  it occupies a bay, delays other jobs, and erodes customer confidence.
                </p>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">🏗️</span>
                  <h3 className="font-semibold">Idle Bay Time</h3>
                </div>
                <div className="text-2xl font-bold text-red-400 mb-1">
                  {fmt(analytics.leaks.idleBayLeak * (365 / 4))}/yr
                </div>
                <p className="text-sm text-gray-500">
                  Empty bay hours × average revenue per bay-hour. Every hour a bay sits empty is ~$80 
                  in potential revenue not generated.
                </p>
              </div>
            </div>

            {/* 90-Day Action Plan */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <h3 className="font-semibold text-lg mb-4">📋 90-Day Action Plan</h3>
              <div className="space-y-3">
                <div className="flex gap-3 items-start">
                  <span className="bg-red-500/20 text-red-400 text-xs px-2 py-0.5 rounded mt-0.5">Week 1-2</span>
                  <div>
                    <div className="font-medium text-sm">Standardize Parts Markup</div>
                    <div className="text-sm text-gray-500">Set minimum markup targets by category. Review tech-by-tech pricing and eliminate below-benchmark jobs.</div>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <span className="bg-amber-500/20 text-amber-400 text-xs px-2 py-0.5 rounded mt-0.5">Week 3-4</span>
                  <div>
                    <div className="font-medium text-sm">Address Labor Efficiency</div>
                    <div className="text-sm text-gray-500">Identify techs below 85% efficiency. Check if it&apos;s skill (training needed) or process (wrong jobs assigned). Target: 95%+ for senior techs.</div>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <span className="bg-blue-500/20 text-blue-400 text-xs px-2 py-0.5 rounded mt-0.5">Month 2</span>
                  <div>
                    <div className="font-medium text-sm">Reduce Comebacks</div>
                    <div className="text-sm text-gray-500">Track patterns by tech and job type. Implement quality checklists for high-comeback categories. Target: under 3%.</div>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <span className="bg-green-500/20 text-green-400 text-xs px-2 py-0.5 rounded mt-0.5">Month 3</span>
                  <div>
                    <div className="font-medium text-sm">Optimize Bay Scheduling</div>
                    <div className="text-sm text-gray-500">Stagger appointments to minimize idle time. Route high-margin jobs to high-efficiency techs. Target: 80%+ bay utilization.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

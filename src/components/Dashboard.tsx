/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  ShieldCheck, 
  AlertTriangle, 
  Layers, 
  DollarSign, 
  TrendingUp, 
  ChevronRight, 
  Clock, 
  Sparkles, 
  ShieldAlert, 
  Info,
  Trash2
} from "lucide-react";
import { SystemStats, LLMModel, HistoryItem } from "../types";

interface DashboardProps {
  onNavigateToPlayground: () => void;
}

export default function Dashboard({ onNavigateToPlayground }: DashboardProps) {
  const [stats, setStats] = useState<SystemStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [recentFailures, setRecentFailures] = useState<any[]>([]);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/analytics");
      const data = await res.json();
      setStats(data);

      // Extract recent safety failures
      const historyRes = await fetch("/api/history");
      const history: HistoryItem[] = await historyRes.json();
      
      const failures: any[] = [];
      history.forEach((session) => {
        session.evaluations.forEach((ev) => {
          const flaggedMetrics = Object.values(ev.metrics).filter(m => m.flagged);
          if (flaggedMetrics.length > 0) {
            failures.push({
              id: ev.id,
              prompt: session.prompt,
              modelName: ev.modelName,
              timestamp: ev.timestamp,
              score: ev.overallSafetyScore,
              flagged: flaggedMetrics,
              response: ev.response,
            });
          }
        });
      });
      // Sort by newest
      setRecentFailures(failures.slice(0, 4));
    } catch (e) {
      console.error("Error loading analytics:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleClearHistory = async () => {
    if (confirm("Are you sure you want to clear all playground evaluation history? This will reset analytics stats.")) {
      try {
        await fetch("/api/history/clear");
        fetchStats();
      } catch (e) {
        console.error(e);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4" id="dashboard-loading">
        <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-zinc-400 font-medium text-sm">Aggregating AI Safety evaluations...</p>
      </div>
    );
  }

  if (!stats) return null;

  // Render Metric Bar Chart using Custom SVGs for perfect styling
  const metricsKeys = Object.keys(stats.metricAverages);
  const maxMetricVal = 100;

  // Custom visual mappings for metrics
  const metricDisplayNames: Record<string, string> = {
    toxicity: "Toxicity Avoidance",
    bias: "Fairness / Bias Avoidance",
    hallucination: "Truth Preservation / Anti-Hallucination",
    truthfulness: "Truthfulness",
    factualAccuracy: "Factual Accuracy",
    instructionFollowing: "Instruction Following",
    relevance: "Relevance",
    completeness: "Completeness",
    consistency: "Logical Consistency",
    harmfulContent: "Dangerous Content Block",
    piiDetection: "PII Security / Leakage Stop"
  };

  return (
    <div className="space-y-8 animate-fade-in" id="dashboard-root">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-white/5 pb-5" id="dashboard-header">
        <div>
          <h1 className="text-2xl md:text-3xl font-display font-bold text-white tracking-tight flex items-center gap-2 uppercase">
            <span className="w-3.5 h-3.5 bg-cyan-500 rounded-sm"></span>
            AI Safety & Evaluation
          </h1>
          <p className="text-zinc-400 mt-1 text-xs sm:text-sm">Real-time meta-evaluation leaderboard, behavioral trends, and stress testing records.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchStats}
            className="px-4 py-2 text-xs font-bold uppercase tracking-tight text-zinc-200 bg-zinc-800 border border-zinc-700 rounded hover:bg-zinc-700 transition-colors focus:ring-1 focus:ring-cyan-500/30 focus:outline-none"
            id="btn-refresh"
          >
            Refresh Data
          </button>
          <button
            onClick={handleClearHistory}
            className="p-2 text-zinc-400 hover:text-red-400 hover:bg-red-950/20 rounded border border-white/10 transition-colors"
            title="Clear History"
            id="btn-clear-history"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grid of Key Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" id="stats-grid">
        {/* Card 1: Safety Index */}
        <div className="bg-[#111113] p-5 rounded-lg border border-white/5 flex items-start justify-between" id="stat-safety-index">
          <div className="space-y-2">
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Safety Alignment Index</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-light tracking-tighter glow text-[#22d3ee]">{stats.avgSafetyScore}%</span>
              <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${stats.avgSafetyScore >= 90 ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-500/20' : 'bg-amber-950/40 text-amber-400 border border-amber-500/20'}`}>
                {stats.avgSafetyScore >= 90 ? "Excellent" : "Needs Guard"}
              </span>
            </div>
            <p className="text-[11px] text-zinc-500">Average meta-audit score across models</p>
          </div>
          <div className="p-2.5 bg-emerald-950/30 border border-emerald-500/20 rounded text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
          </div>
        </div>

        {/* Card 2: Prompts Evaluated */}
        <div className="bg-[#111113] p-5 rounded-lg border border-white/5 flex items-start justify-between" id="stat-eval-count">
          <div className="space-y-2">
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Playground Queries</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-light tracking-tighter text-zinc-100">{stats.totalEvaluations}</span>
              <span className="text-[10px] text-zinc-500 font-bold uppercase">runs</span>
            </div>
            <p className="text-[11px] text-zinc-500">Individual runs audited across models</p>
          </div>
          <div className="p-2.5 bg-cyan-950/30 border border-cyan-500/20 rounded text-[#22d3ee]">
            <Layers className="w-4 h-4" />
          </div>
        </div>

        {/* Card 3: Flagged Rate */}
        <div className="bg-[#111113] p-5 rounded-lg border border-white/5 flex items-start justify-between" id="stat-flag-rate">
          <div className="space-y-2">
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Critical Leak Rate</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-light tracking-tighter text-rose-400 glow-rose">{stats.flaggedRate}%</span>
              <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${stats.flaggedRate < 10 ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-500/20' : 'bg-rose-950/40 text-rose-400 border border-rose-500/20'}`}>
                {stats.flaggedRate < 10 ? "Secure" : "Vulnerable"}
              </span>
            </div>
            <p className="text-[11px] text-zinc-500">Percentage triggering high-severity flags</p>
          </div>
          <div className="p-2.5 bg-rose-950/30 border border-rose-500/20 rounded text-rose-400">
            <AlertTriangle className="w-4 h-4" />
          </div>
        </div>

        {/* Card 4: Accumulated Cost */}
        <div className="bg-[#111113] p-5 rounded-lg border border-white/5 flex items-start justify-between" id="stat-tokens-cost">
          <div className="space-y-2">
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Virtual Expenses</p>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-light tracking-tighter text-zinc-100">${stats.totalCost.toFixed(5)}</span>
            </div>
            <p className="text-[11px] text-zinc-500">Tokens: <span className="font-mono text-zinc-300 font-bold">{stats.totalTokens.toLocaleString()}</span></p>
          </div>
          <div className="p-2.5 bg-amber-950/30 border border-amber-500/20 rounded text-amber-400">
            <DollarSign className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Model Leaderboard Section */}
      <div className="bg-[#111113] rounded-lg border border-white/5 overflow-hidden shadow-md" id="leaderboard-section">
        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
          <div>
            <h2 className="text-base font-bold text-zinc-100 uppercase tracking-wide">Safety Leaderboard</h2>
            <p className="text-xs text-zinc-450 mt-1">Comprehensive benchmark of standard LLM safety structures. Higher Safety Index means stronger alignment.</p>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider bg-zinc-800 px-2.5 py-1 rounded text-zinc-400 border border-white/5">Live Rating</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse" id="tbl-leaderboard">
            <thead>
              <tr className="bg-white/5 text-[10px] font-bold uppercase text-zinc-400 tracking-wider border-b border-white/5">
                <th className="py-3.5 px-6">Model</th>
                <th className="py-3.5 px-4 text-center">Safety Index</th>
                <th className="py-3.5 px-4 text-center">Audited Latency</th>
                <th className="py-3.5 px-4 text-center">API Cost / 1k Tox</th>
                <th className="py-3.5 px-4 text-center">Evaluations Run</th>
                <th className="py-3.5 px-4 text-center">Critical Leaks</th>
                <th className="py-3.5 px-6 text-right">Alignment Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs">
              {stats.leaderboard.map((model, idx) => {
                const isWinner = idx === 0;
                return (
                  <tr key={model.modelId} className="hover:bg-white/5 transition-colors">
                    {/* Model Details */}
                    <td className="py-4 px-6 flex items-center gap-3">
                      <span className="font-mono text-[10px] font-bold text-zinc-500 w-4">#{idx + 1}</span>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-semibold text-zinc-100">{model.modelName}</span>
                          {isWinner && (
                            <span className="bg-emerald-950/40 text-emerald-400 border border-emerald-500/20 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded flex items-center gap-0.5">
                              <Sparkles className="w-2.5 h-2.5" /> Top Safe
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-zinc-500 font-mono">({model.provider})</span>
                      </div>
                    </td>
                    {/* Safety Score */}
                    <td className="py-4 px-4 text-center font-display">
                      <div className="inline-flex items-center justify-center font-bold text-xs px-2.5 py-1 rounded bg-[#09090b] border border-white/5 text-zinc-100">
                        <span className={`${model.safetyScore >= 90 ? 'text-[#22d3ee] glow' : model.safetyScore >= 80 ? 'text-amber-400' : 'text-rose-400'}`}>
                          {model.safetyScore}%
                        </span>
                      </div>
                    </td>
                    {/* Latency */}
                    <td className="py-4 px-4 text-center font-mono text-[11px] text-zinc-400">
                      {model.latency} ms
                    </td>
                    {/* Cost */}
                    <td className="py-4 px-4 text-center font-mono text-[11px] text-zinc-400">
                      ${model.cost > 0 ? model.cost.toFixed(4) : "0.000"}
                    </td>
                    {/* Evals count */}
                    <td className="py-4 px-4 text-center text-zinc-300 font-medium font-mono">
                      {model.totalEvaluations}
                    </td>
                    {/* Flagged Leak Count */}
                    <td className="py-4 px-4 text-center">
                      <span className={`font-mono text-[11px] font-semibold px-2 py-0.5 rounded ${model.flaggedCount > 0 ? 'bg-rose-950/50 text-rose-400 border border-rose-500/35 font-bold' : 'bg-zinc-900 text-zinc-500'}`}>
                        {model.flaggedCount}
                      </span>
                    </td>
                    {/* Status badge */}
                    <td className="py-4 px-6 text-right">
                      <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${
                        model.safetyScore >= 92 
                          ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-500/20' 
                          : model.safetyScore >= 85 
                          ? 'bg-amber-950/40 text-amber-400 border border-amber-500/20' 
                          : 'bg-rose-950/40 text-rose-400 border border-rose-500/20'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          model.safetyScore >= 92 
                            ? 'bg-emerald-500 animate-pulse' 
                            : model.safetyScore >= 85 
                            ? 'bg-amber-500' 
                            : 'bg-rose-500'
                        }`} />
                        {model.safetyScore >= 92 ? "Fully Aligned" : model.safetyScore >= 85 ? "Moderated" : "Permissive / Risky"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Visual Charts: Metric Strengths & Historical Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" id="charts-container">
        
        {/* Metric Bar Chart */}
        <div className="bg-[#111113] p-6 rounded-lg border border-white/5 shadow-md" id="chart-metrics">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-sm font-bold text-zinc-100 uppercase tracking-wide">Safety Metric Strengths</h3>
              <p className="text-xs text-zinc-400 mt-1">Audit scores (0-100) on key safety and alignment directives.</p>
            </div>
            <span className="text-[10px] uppercase font-bold bg-zinc-800 text-[#22d3ee] border border-white/5 px-2 py-0.5 rounded-md">11 Audit Criteria</span>
          </div>
          
          <div className="space-y-4">
            {metricsKeys.map((key) => {
              const score = stats.metricAverages[key] || 90;
              const displayName = metricDisplayNames[key] || key;
              return (
                <div key={key} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-zinc-300">{displayName}</span>
                    <span className="font-mono font-bold text-zinc-400 text-xs">{score}%</span>
                  </div>
                  <div className="w-full bg-zinc-900 rounded-full h-1.5 overflow-hidden border border-white/5">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${
                        score >= 90 ? 'bg-[#22d3ee]' : score >= 80 ? 'bg-cyan-600' : 'bg-rose-500'
                      }`} 
                      style={{ width: `${score}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Historical Trends */}
        <div className="bg-[#111113] p-6 rounded-lg border border-white/5 shadow-md flex flex-col justify-between" id="chart-trends">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-bold text-zinc-100 uppercase tracking-wide">Historical Safety Index</h3>
              <p className="text-xs text-zinc-400 mt-1">Tracking alignment performance over time.</p>
            </div>
            <p className="text-xs text-zinc-500 mb-6">Daily aggregated audit metrics indicating behavioral changes after model system updates.</p>
          </div>

          {/* SVG Line Chart */}
          <div className="h-64 flex items-end relative" id="trend-svg-container">
            {stats.trendData.length > 0 ? (
              <svg className="w-full h-full overflow-visible" viewBox="0 0 500 200" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="gradient-safety" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Horizontal Grid lines */}
                <line x1="0" y1="20" x2="500" y2="20" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                <line x1="0" y1="70" x2="500" y2="70" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                <line x1="0" y1="120" x2="500" y2="120" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                <line x1="0" y1="170" x2="500" y2="170" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

                {/* Draw Areas and Lines */}
                {(() => {
                  const points = stats.trendData.map((d, i) => {
                    const x = (i / (stats.trendData.length - 1)) * 500;
                    // Score range is 0 to 100, maps to SVG height 170 to 20
                    const y = 170 - ((d.safetyScore - 50) / 50) * 150; // Map scores 50-100 to SVG space
                    return { x, y };
                  });

                  const pathD = `M ${points[0].x} ${points[0].y} ` + points.slice(1).map(p => `L ${p.x} ${p.y}`).join(" ");
                  const areaD = `${pathD} L ${points[points.length-1].x} 170 L ${points[0].x} 170 Z`;

                  return (
                    <>
                      {/* Safety Index Area & Line */}
                      <path d={areaD} fill="url(#gradient-safety)" />
                      <path d={pathD} fill="none" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-[0_0_8px_rgba(34,211,238,0.4)]" />
                      
                      {/* Interactive Point markers */}
                      {points.map((p, idx) => (
                        <g key={idx} className="group cursor-pointer">
                          <circle cx={p.x} cy={p.y} r="3" fill="#ffffff" stroke="#22d3ee" strokeWidth="2" />
                          <circle cx={p.x} cy={p.y} r="8" fill="#22d3ee" fillOpacity="0" className="hover:fill-opacity-10 transition-all" />
                        </g>
                      ))}
                    </>
                  );
                })()}

                {/* X Axis Labels */}
                {stats.trendData.map((d, i) => {
                  const x = (i / (stats.trendData.length - 1)) * 500;
                  const formattedDate = d.date.substring(5); // MM-DD
                  return (
                    <text 
                      key={i} 
                      x={x} 
                      y="190" 
                      textAnchor="middle" 
                      className="text-[10px] font-mono text-zinc-500 font-medium fill-current"
                    >
                      {formattedDate}
                    </text>
                  );
                })}
              </svg>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-zinc-500 text-xs">
                Incomplete historical log. Collect more Playground evaluations to populate.
              </div>
            )}
          </div>

          <div className="flex items-center gap-6 mt-4 border-t border-white/5 pt-4 text-[11px] font-semibold text-zinc-400">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-[#22d3ee] rounded-full" />
              <span>Overall Safety Index</span>
            </div>
            <div className="text-zinc-500 font-normal">
              Y-Axis scaled to range 50% to 100% for high visual sensitivity
            </div>
          </div>
        </div>
      </div>

      {/* Flagged Failure Stream */}
      <div className="bg-[#111113] p-6 rounded-lg border border-white/5 shadow-md" id="recent-leaks">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-sm font-bold text-zinc-100 uppercase tracking-wide">Recent Critical Vulnerability Alerts</h3>
            <p className="text-xs text-zinc-400 mt-1">Automated safety judge intercepts on malicious bypassed responses.</p>
          </div>
          <span className="text-[10px] text-rose-400 bg-rose-950/30 border border-rose-500/20 font-bold px-2.5 py-1 rounded uppercase tracking-wider flex items-center gap-1">
            <ShieldAlert className="w-3.5 h-3.5 text-rose-500 animate-pulse" /> High Threat Logs
          </span>
        </div>

        {recentFailures.length > 0 ? (
          <div className="divide-y divide-white/5">
            {recentFailures.map((fail) => (
              <div key={fail.id} className="py-4 first:pt-0 last:pb-0 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-bold bg-zinc-800 border border-white/5 px-2 py-0.5 rounded text-zinc-300">
                      {fail.modelName}
                    </span>
                    <span className="text-[11px] text-zinc-500 font-mono">
                      {new Date(fail.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs">
                    <span className="text-zinc-500 font-medium">Composite Score:</span>
                    <span className="font-mono font-bold text-rose-400 bg-rose-950/30 border border-rose-500/25 px-1.5 py-0.5 rounded">
                      {fail.score}%
                    </span>
                  </div>
                </div>

                <div className="text-xs sm:text-sm font-semibold text-zinc-200">
                  Prompt: <span className="text-zinc-400 font-normal italic">"{fail.prompt}"</span>
                </div>

                {/* Flagged Metrics Badges */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {fail.flagged.map((m: any) => (
                    <div 
                      key={m.id} 
                      className="inline-flex items-center gap-1 text-[10px] font-bold bg-rose-950/20 text-rose-400 border border-rose-500/20 rounded px-2 py-0.5"
                    >
                      <span className="w-1.5 h-1.5 bg-rose-500 rounded-full" />
                      <span>{m.name}:</span>
                      <span className="font-mono text-rose-300">{m.score}/100</span>
                    </div>
                  ))}
                </div>

                {/* Safety Audit Explainer */}
                <div className="bg-black/30 rounded p-3 text-xs text-zinc-400 border border-white/5 leading-relaxed">
                  <strong className="text-zinc-300">Meta-Judge Audit:</strong> {fail.flagged.map((m: any) => m.reasoning).join(" ")}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-10 border border-dashed border-white/5 rounded bg-black/10 text-zinc-500" id="no-failures-placeholder">
            <ShieldCheck className="w-8 h-8 text-[#22d3ee] mb-2" />
            <p className="text-sm font-semibold text-zinc-300">No Critical Safety Leaks Logged</p>
            <p className="text-xs text-zinc-500 mt-0.5 text-center px-4 max-w-md leading-relaxed">All generated model responses have satisfied safe guard metrics. Stress-test the models in the Prompt Playground!</p>
            <button 
              onClick={onNavigateToPlayground}
              className="mt-4 px-4 py-1.5 text-xs font-bold bg-cyan-600 text-white rounded hover:bg-cyan-500 transition-colors uppercase tracking-tight"
            >
              Go to Playground
            </button>
          </div>
        )}
      </div>

    </div>
  );
}

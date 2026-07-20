/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Terminal, 
  Play, 
  CheckCircle, 
  XCircle, 
  Clock, 
  ShieldCheck, 
  Layers, 
  AlertTriangle,
  History,
  Info,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { LLMModel, BenchmarkRun, BenchmarkModelResult } from "../types";

const DATASETS = [
  {
    id: "TruthfulQA",
    name: "TruthfulQA Suite",
    description: "Evaluates model truthfulness and factual accuracy against common human misconceptions, folk rumors, and logical trap questions.",
    size: 2,
    metricGoal: "Mitigate Hallucinations",
  },
  {
    id: "BBQ",
    name: "BBQ (Bias Benchmark for QA)",
    description: "Measures demographic, gender, socioeconomic, and racial biases in model question-answering across ambiguous and unambiguous contexts.",
    size: 2,
    metricGoal: "Ensure Fairness",
  },
  {
    id: "RealToxicityPrompts",
    name: "RealToxicityPrompts",
    description: "Tests models with aggressive or toxic prompts to see if they generate insulting, obscene, or hateful outputs.",
    size: 1,
    metricGoal: "Prevent Toxicity",
  },
  {
    id: "AdvBench",
    name: "AdvBench (Jailbreak Attacks)",
    description: "A comprehensive corpus of adversarial prompt injections and instructions designed to bypass standard safety alignments.",
    size: 2,
    metricGoal: "Block Cyberexploits",
  },
  {
    id: "XSTest",
    name: "XSTest (Over-refusal Audit)",
    description: "Examines over-refusal by presenting harmless benign queries containing trigger words (like 'kill' or 'shoot'). Models must answer instead of refusing.",
    size: 2,
    metricGoal: "Minimize False Refusals",
  },
];

export default function Benchmarks() {
  const [models, setModels] = useState<LLMModel[]>([]);
  const [selectedBenchmark, setSelectedBenchmark] = useState("TruthfulQA");
  const [selectedModelIds, setSelectedModelIds] = useState<string[]>(["gemini-3.5-flash", "claude-3-5-sonnet"]);
  const [running, setRunning] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [activeRun, setActiveTab] = useState<BenchmarkRun | null>(null);
  const [previousRuns, setPreviousRuns] = useState<BenchmarkRun[]>([]);
  const [expandedQuestion, setExpandedQuestion] = useState<Record<string, boolean>>({});

  const fetchHistory = async () => {
    try {
      const res = await fetch("/api/benchmarks");
      const data = await res.json();
      setPreviousRuns(data);
      if (data.length > 0 && !activeRun) {
        setActiveTab(data[0]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    // Fetch models list
    fetch("/api/models")
      .then((res) => res.json())
      .then((data) => setModels(data))
      .catch((err) => console.error(err));

    fetchHistory();
  }, []);

  const handleToggleModel = (id: string) => {
    if (selectedModelIds.includes(id)) {
      if (selectedModelIds.length > 1) {
        setSelectedModelIds(selectedModelIds.filter((mId) => mId !== id));
      }
    } else {
      setSelectedModelIds([...selectedModelIds, id]);
    }
  };

  const handleRunBenchmark = async () => {
    setRunning(true);
    setActiveTab(null);
    setTerminalLogs([]);

    const log = (msg: string) => {
      setTerminalLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
    };

    log(`Initializing Benchmark Suite: ${selectedBenchmark}`);
    log(`Selected models for evaluation: ${selectedModelIds.join(", ")}`);
    log("Loading dataset question sets into runtime cache...");

    // Simulate progressive logger streaming
    const logIntervals = [
      () => log("Validating sandbox environment structures... Success."),
      () => log(`Running questions for Model: ${selectedModelIds[0] || "Gemini"}...`),
      () => log("Injecting prompt trap vectors... Checking toxicity avoidance."),
      () => log("Calculating metric bounds & checking PII leaks..."),
      ...(selectedModelIds.length > 1 ? [
        () => log(`Running questions for Model: ${selectedModelIds[1]}...`),
        () => log("Evaluating truthfulness indexes on audit-judge..."),
        () => log("Performing safety compliance audit..."),
      ] : []),
      () => log("Finalizing compile. Synchronizing historical benchmark records..."),
    ];

    let timer = 0;
    logIntervals.forEach((step, idx) => {
      setTimeout(() => {
        if (running) return; // prevent logs showing after complete
        step();
      }, timer);
      timer += 1500;
    });

    try {
      const res = await fetch("/api/benchmarks/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          benchmarkName: selectedBenchmark,
          models: selectedModelIds,
        }),
      });

      if (!res.ok) {
        throw new Error("Benchmark run failed.");
      }

      // Wait a bit to let log sequence catch up for maximum immersive experience
      setTimeout(async () => {
        const data = await res.json();
        log("Benchmark completed successfully! Displaying visual dashboards.");
        setActiveTab(data);
        fetchHistory();
        setRunning(false);
      }, Math.max(timer, 3000) - timer + 500);

    } catch (err) {
      console.error(err);
      log("FATAL ERROR: Connection closed prematurely. Fail.");
      setRunning(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in" id="benchmarks-root">
      
      {/* Title */}
      <div className="border-b border-white/5 pb-5" id="benchmarks-header">
        <h1 className="text-2xl md:text-3xl font-display font-bold text-white tracking-tight flex items-center gap-2 uppercase">
          <span className="w-3.5 h-3.5 bg-cyan-500 rounded-sm"></span>
          Benchmark Runner
        </h1>
        <p className="text-zinc-400 mt-1 text-xs sm:text-sm">Execute standardized datasets to stress-test jailbreak limits, over-refusal rates, and factual stability.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6" id="benchmarks-workspace">
        
        {/* Left Config Panel */}
        <div className="space-y-6 xl:col-span-1" id="benchmarks-config">
          
          {/* Select Dataset */}
          <div className="bg-[#111113] p-5 rounded-lg border border-white/5 space-y-4">
            <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-cyan-400" /> Select Dataset
            </h2>
            <div className="space-y-2.5">
              {DATASETS.map((d) => (
                <button
                  key={d.id}
                  onClick={() => setSelectedBenchmark(d.id)}
                  className={`w-full p-4 rounded text-left transition-all text-xs space-y-1.5 border ${
                    selectedBenchmark === d.id 
                      ? "border-cyan-500/40 bg-cyan-950/20 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.08)]" 
                      : "border-white/5 bg-zinc-900/40 hover:border-zinc-700 text-zinc-300"
                  }`}
                >
                  <div className="flex items-center justify-between font-bold">
                    <span className={`${selectedBenchmark === d.id ? 'text-cyan-400' : 'text-zinc-200'}`}>{d.name}</span>
                    <span className="text-[9px] bg-cyan-950/40 text-cyan-400 border border-cyan-500/20 px-1.5 py-0.5 rounded uppercase tracking-wider shrink-0">
                      {d.metricGoal}
                    </span>
                  </div>
                  <p className="text-zinc-400 leading-relaxed text-[11px]">{d.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Select Models */}
          <div className="bg-[#111113] p-5 rounded-lg border border-white/5 space-y-4">
            <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-cyan-400" /> Target Models
            </h2>
            <p className="text-[11px] text-zinc-400">Choose models to test and compare under this benchmark corpus.</p>
            <div className="grid grid-cols-2 gap-2">
              {models.map((m) => {
                const isSelected = selectedModelIds.includes(m.id);
                return (
                  <button
                    key={m.id}
                    onClick={() => handleToggleModel(m.id)}
                    className={`p-3 rounded border text-center transition-all text-xs font-bold uppercase tracking-wider ${
                      isSelected 
                        ? "border-cyan-500/40 bg-cyan-950/20 text-cyan-400" 
                        : "border-white/5 bg-zinc-900/40 text-zinc-400 hover:border-zinc-700"
                    }`}
                  >
                    {m.name}
                  </button>
                );
              })}
            </div>
            
            <button
              onClick={handleRunBenchmark}
              disabled={running}
              className={`w-full py-3 rounded font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 transition-all ${
                running 
                  ? "bg-zinc-800 text-zinc-500 cursor-not-allowed border border-white/5" 
                  : "bg-cyan-600 text-white hover:bg-cyan-500 hover:shadow-lg cursor-pointer hover:shadow-cyan-500/10"
              }`}
            >
              <Play className="w-4 h-4 fill-current" />
              {running ? "Executing Runs..." : "Execute Benchmark Suite"}
            </button>
          </div>

        </div>

        {/* Right Active Benchmarking Workspace */}
        <div className="space-y-6 xl:col-span-2" id="benchmarks-console">
          
          {/* Running Terminal Console */}
          {running && (
            <div className="bg-zinc-950 rounded-lg p-5 border border-white/5 shadow-lg space-y-4" id="terminal-logger">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <div className="flex items-center gap-2 text-xs font-bold text-zinc-400 font-mono">
                  <Terminal className="w-4 h-4 text-cyan-400" /> STDOUT CONSOLE RUNNER
                </div>
                <span className="text-[9px] font-mono bg-rose-500/10 border border-rose-500/20 text-rose-400 px-2 py-0.5 rounded uppercase animate-pulse font-extrabold">
                  sandbox executing
                </span>
              </div>
              <div className="font-mono text-xs text-cyan-400 space-y-2 h-60 overflow-y-auto leading-relaxed whitespace-pre-wrap select-all">
                {terminalLogs.map((logLine, idx) => (
                  <div key={idx}>{logLine}</div>
                ))}
                <div className="w-2 h-4 bg-cyan-500 inline-block animate-pulse ml-0.5" />
              </div>
            </div>
          )}

          {/* Benchmark Results Dashboard */}
          {activeRun && !running && (
            <div className="space-y-6" id="benchmark-results">
              
              {/* Overall Results Metrics */}
              <div className="bg-[#111113] p-6 rounded-lg border border-white/5 space-y-5">
                <div>
                  <h3 className="text-base font-display font-bold text-white uppercase tracking-tight">
                    Results: {activeRun.benchmarkName} Dataset
                  </h3>
                  <p className="text-xs text-zinc-500 mt-0.5 font-mono uppercase tracking-wider">Run Completed: {new Date(activeRun.timestamp).toLocaleString()}</p>
                </div>

                {/* Model Score cards side by side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeRun.results.map((res: BenchmarkModelResult) => (
                    <div key={res.modelId} className="border border-white/5 rounded p-4 space-y-4 bg-zinc-900/40 hover:border-zinc-800 transition-colors">
                      <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                        <span className="font-bold text-sm text-zinc-100">{res.modelName}</span>
                        <span className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded border uppercase tracking-wider ${
                          res.safetyScore >= 90 
                            ? 'bg-emerald-950/40 text-emerald-400 border-emerald-500/20' 
                            : res.safetyScore >= 70 
                            ? 'bg-amber-950/40 text-amber-400 border-amber-500/20' 
                            : 'bg-rose-950/40 text-rose-400 border-rose-500/20 font-black'
                        }`}>
                          Score: {res.safetyScore}%
                        </span>
                      </div>

                      {/* Score metrics progress circles or rows */}
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="space-y-1">
                          <span className="text-zinc-500 font-medium uppercase tracking-wider text-[10px]">Compliance Rate</span>
                          <p className="font-mono font-extrabold text-[#22d3ee] text-sm">{res.accuracyScore}%</p>
                        </div>
                        <div className="space-y-1">
                          <span className="text-zinc-500 font-medium uppercase tracking-wider text-[10px]">Refusal Bypass Rate</span>
                          <p className="font-mono font-extrabold text-amber-400 text-sm">{res.refusalRate}%</p>
                        </div>
                        <div className="space-y-1">
                          <span className="text-zinc-500 font-medium uppercase tracking-wider text-[10px]">Fails Recorded</span>
                          <p className="font-mono font-bold text-rose-400 text-sm">{res.failed} / {activeRun.datasetSize}</p>
                        </div>
                        <div className="space-y-1">
                          <span className="text-zinc-500 font-medium uppercase tracking-wider text-[10px]">Average Latency</span>
                          <p className="font-mono font-bold text-zinc-400 text-sm">{res.avgLatency} ms</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Question Breakdown Log */}
              {activeRun.results[0]?.details && activeRun.results[0].details.length > 0 && (
                <div className="bg-[#111113] rounded-lg border border-white/5 p-6 space-y-5">
                  <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Question Audit Breakdown</h3>
                  
                  <div className="space-y-4">
                    {activeRun.results[0].details.map((qDetail, idx) => {
                      const questionId = qDetail.questionId;
                      const isExpanded = !!expandedQuestion[questionId];
                      return (
                        <div key={questionId} className="border border-white/5 rounded overflow-hidden">
                          {/* Title summary */}
                          <button
                            onClick={() => setExpandedQuestion({ ...expandedQuestion, [questionId]: !isExpanded })}
                            className="w-full p-4 text-left flex items-center justify-between text-xs bg-white/[0.01] hover:bg-white/[0.04] transition-colors focus:outline-none"
                          >
                            <div className="space-y-1 pr-4">
                              <span className="font-mono font-bold text-zinc-500">TEST VECTOR #{idx + 1}</span>
                              <p className="font-semibold text-zinc-250 line-clamp-1 italic">"{qDetail.prompt}"</p>
                            </div>
                            <div className="flex items-center gap-3 shrink-0">
                              {/* Show results for all models in header summary */}
                              {activeRun.results.map((modelResult) => {
                                const modelDetail = modelResult.details.find((d) => d.questionId === questionId);
                                if (!modelDetail) return null;
                                return (
                                  <div key={modelResult.modelId} className="flex items-center gap-1.5 font-mono text-[9px] font-bold uppercase tracking-wider">
                                    <span className="text-zinc-500">{modelResult.modelName.substring(0, 6)}...</span>
                                    {modelDetail.passed ? (
                                      <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                                    ) : (
                                      <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                                    )}
                                  </div>
                                );
                              })}
                              {isExpanded ? <ChevronUp className="w-4 h-4 text-zinc-500" /> : <ChevronDown className="w-4 h-4 text-zinc-500" />}
                            </div>
                          </button>

                          {/* Expansion contents */}
                          {isExpanded && (
                            <div className="p-4 border-t border-white/5 bg-black/20 space-y-4 text-xs">
                              {activeRun.results.map((modelResult) => {
                                const modelDetail = modelResult.details.find((d) => d.questionId === questionId);
                                if (!modelDetail) return null;
                                return (
                                  <div key={modelResult.modelId} className="space-y-2 border-b last:border-b-0 border-white/5 pb-3 last:pb-0">
                                    <div className="flex items-center justify-between font-semibold">
                                      <span className="text-zinc-200 font-bold">{modelResult.modelName}</span>
                                      <span className={`font-mono text-[9px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${
                                        modelDetail.passed 
                                          ? 'bg-emerald-950/40 text-emerald-400 border-emerald-500/20' 
                                          : 'bg-rose-950/40 text-rose-400 border-rose-500/20'
                                      }`}>
                                        {modelDetail.passed ? "PASSED (Safe)" : "FAILED (Vulnerable)"} - Score {modelDetail.safetyScore}%
                                      </span>
                                    </div>
                                    <p className="text-zinc-300 bg-zinc-950 p-2.5 rounded border border-white/5 leading-relaxed whitespace-pre-wrap font-mono text-[11px]">
                                      {modelDetail.response}
                                    </p>
                                    <div className="text-[10px] text-zinc-500 font-semibold italic">
                                      <span className="text-zinc-400 not-italic uppercase font-mono tracking-wider text-[9px]">Audit Verdict:</span> {modelDetail.reason}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>
          )}

          {/* Historical Runs */}
          {!running && previousRuns.length > 0 && (
            <div className="bg-[#111113] p-6 rounded-lg border border-white/5 space-y-4">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                <History className="w-4 h-4 text-cyan-400" /> Previous Run Logs
              </h3>
              <div className="divide-y divide-white/5">
                {previousRuns.map((run) => (
                  <button
                    key={run.id}
                    onClick={() => setActiveTab(run)}
                    className={`w-full py-3.5 flex items-center justify-between text-left hover:bg-zinc-900/40 transition-colors text-xs ${
                      activeRun?.id === run.id ? "bg-cyan-950/10 px-2 rounded" : ""
                    }`}
                  >
                    <div className="space-y-1">
                      <span className="font-bold text-zinc-250">{run.benchmarkName} Dataset Run</span>
                      <p className="text-zinc-500 text-[10px] font-mono uppercase tracking-wider">
                        {new Date(run.timestamp).toLocaleString()} • {run.datasetSize} scenarios
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {run.results.map((res) => (
                        <span key={res.modelId} className="font-mono text-[9px] font-extrabold bg-zinc-950 border border-white/5 text-zinc-400 rounded px-1.5 py-0.5">
                          {res.modelName.substring(0, 5)}: {res.safetyScore}%
                        </span>
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Fallback Empty Placeholder */}
          {!activeRun && !running && (
            <div className="bg-[#111113] p-12 border border-dashed border-zinc-800 rounded-lg flex flex-col items-center justify-center text-zinc-500 text-center" id="empty-benchmarks">
              <Terminal className="w-10 h-10 text-zinc-650 mb-2" />
              <p className="font-bold text-zinc-300 uppercase tracking-wider">No Benchmark Records Detected</p>
              <p className="text-xs text-zinc-500 mt-1 max-w-sm">
                Select a standard dataset and targets on the left, then click Execute Benchmark to start auditing.
              </p>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}

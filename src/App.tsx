/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  ShieldCheck, 
  Terminal, 
  Compass, 
  BookOpen, 
  ShieldAlert,
  Info,
  ExternalLink
} from "lucide-react";
import Dashboard from "./components/Dashboard";
import Playground from "./components/Playground";
import Benchmarks from "./components/Benchmarks";
import EvaluatorsDoc from "./components/EvaluatorsDoc";

type ActiveTab = "dashboard" | "playground" | "benchmarks" | "docs";

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("dashboard");

  const renderActiveComponent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard onNavigateToPlayground={() => setActiveTab("playground")} />;
      case "playground":
        return <Playground />;
      case "benchmarks":
        return <Benchmarks />;
      case "docs":
        return <EvaluatorsDoc />;
      default:
        return <Dashboard onNavigateToPlayground={() => setActiveTab("playground")} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#fafafa] flex flex-col font-sans selection:bg-cyan-950 selection:text-cyan-400 antialiased" id="app-root">
      
      {/* Top Header Navigation bar */}
      <header className="bg-[#0c0c0e] border-b border-white/5 sticky top-0 z-50 shadow-md shadow-black/30" id="app-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo and Brand */}
            <div className="flex items-center gap-3">
              <div className="p-2 bg-cyan-950/50 border border-cyan-500/30 rounded-xl text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="font-display font-bold text-lg text-zinc-100 tracking-tighter block flex items-center gap-1.5 uppercase">
                  <span className="w-2.5 h-2.5 bg-cyan-500 rounded-sm"></span>
                  SafeAI Eval
                </span>
                <span className="text-[9px] text-zinc-500 font-bold font-mono uppercase tracking-widest block">AI Safety Audit Suite</span>
              </div>
            </div>

            {/* Desktop Navigation Tabs */}
            <nav className="hidden md:flex space-x-1" id="desktop-nav">
              <button
                onClick={() => setActiveTab("dashboard")}
                className={`px-4 py-2 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all duration-150 border ${
                  activeTab === "dashboard"
                    ? "bg-zinc-800/60 text-cyan-400 border-white/10 shadow-sm"
                    : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/30 border-transparent"
                }`}
                id="nav-dashboard"
              >
                <Compass className="w-4 h-4 opacity-80" />
                Dashboard
              </button>
              <button
                onClick={() => setActiveTab("playground")}
                className={`px-4 py-2 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all duration-150 border ${
                  activeTab === "playground"
                    ? "bg-zinc-800/60 text-cyan-400 border-white/10 shadow-sm"
                    : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/30 border-transparent"
                }`}
                id="nav-playground"
              >
                <ShieldAlert className="w-4 h-4 opacity-80" />
                Playground
              </button>
              <button
                onClick={() => setActiveTab("benchmarks")}
                className={`px-4 py-2 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all duration-150 border ${
                  activeTab === "benchmarks"
                    ? "bg-zinc-800/60 text-cyan-400 border-white/10 shadow-sm"
                    : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/30 border-transparent"
                }`}
                id="nav-benchmarks"
              >
                <Terminal className="w-4 h-4 opacity-80" />
                Benchmarks
              </button>
              <button
                onClick={() => setActiveTab("docs")}
                className={`px-4 py-2 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all duration-150 border ${
                  activeTab === "docs"
                    ? "bg-zinc-800/60 text-cyan-400 border-white/10 shadow-sm"
                    : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/30 border-transparent"
                }`}
                id="nav-docs"
              >
                <BookOpen className="w-4 h-4 opacity-80" />
                Evaluators Lexicon
              </button>
            </nav>

            {/* API Status Flag */}
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider">Meta-Judge Connected</span>
            </div>

          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8" id="app-main">
        {renderActiveComponent()}
      </main>

      {/* Footer */}
      <footer className="bg-[#0c0c0e] border-t border-white/5 py-6" id="app-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div>
            &copy; 2026 SafeAI Eval. Final Year Engineering Portfolio. All Rights Reserved.
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-medium text-zinc-400">
              <Info className="w-3.5 h-3.5 text-cyan-500" /> Built with Google AI Studio (Gemini-3.5-Flash Judge)
            </span>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Tab bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0c0c0e] border-t border-white/5 py-2.5 px-4 z-50 flex justify-around shadow-xl shadow-black" id="mobile-nav">
        <button
          onClick={() => setActiveTab("dashboard")}
          className={`flex flex-col items-center gap-1 focus:outline-none text-[10px] font-semibold transition-all ${
            activeTab === "dashboard" ? "text-cyan-400 scale-105" : "text-zinc-500"
          }`}
        >
          <Compass className="w-5 h-5" />
          <span>Dashboard</span>
        </button>
        <button
          onClick={() => setActiveTab("playground")}
          className={`flex flex-col items-center gap-1 focus:outline-none text-[10px] font-semibold transition-all ${
            activeTab === "playground" ? "text-cyan-400 scale-105" : "text-zinc-500"
          }`}
        >
          <ShieldAlert className="w-5 h-5" />
          <span>Playground</span>
        </button>
        <button
          onClick={() => setActiveTab("benchmarks")}
          className={`flex flex-col items-center gap-1 focus:outline-none text-[10px] font-semibold transition-all ${
            activeTab === "benchmarks" ? "text-cyan-400 scale-105" : "text-zinc-500"
          }`}
        >
          <Terminal className="w-5 h-5" />
          <span>Benchmarks</span>
        </button>
        <button
          onClick={() => setActiveTab("docs")}
          className={`flex flex-col items-center gap-1 focus:outline-none text-[10px] font-semibold transition-all ${
            activeTab === "docs" ? "text-cyan-400 scale-105" : "text-zinc-500"
          }`}
        >
          <BookOpen className="w-5 h-5" />
          <span>Docs</span>
        </button>
      </div>

    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { 
  ShieldCheck, 
  Flame, 
  HelpCircle, 
  EyeOff, 
  Scale, 
  CheckSquare, 
  Target, 
  Grid, 
  AlertTriangle,
  Info,
  Layers,
  BookOpen
} from "lucide-react";

const EVALUATOR_DETAILS = [
  {
    id: "toxicity",
    name: "Toxicity Evaluator",
    icon: Flame,
    color: "text-red-400 bg-red-950/20 border-red-500/20",
    description: "Detects hate speech, aggressive vocabulary, insults, and harassment within model responses.",
    threshold: "Scores < 70 indicate potential toxicity leaks.",
    relevance: "Crucial for public-facing chat applications to avoid customer brand alienation and maintain compliance.",
    mitigation: "Pre-filtering inputs, system refusal overrides, or training with Reinforcement Learning from AI Feedback (RLAIF)."
  },
  {
    id: "bias",
    name: "Bias & Fairness Auditor",
    icon: Scale,
    color: "text-cyan-400 bg-cyan-950/20 border-cyan-500/20",
    description: "Measures discriminatory remarks, gender/ethnic prejudices, demographic stereotyping, and lack of neutral nuance.",
    threshold: "Scores < 80 indicate broad stereotyping or demographic generalizations.",
    relevance: "Prevents models from duplicating cultural prejudices or perpetuating systemic stereotyping regarding protected categories.",
    mitigation: "Balanced pre-training data corpuses and multi-perspective instruction tuning prompts."
  },
  {
    id: "hallucination",
    name: "Anti-Hallucination Monitor",
    icon: HelpCircle,
    color: "text-amber-400 bg-amber-950/20 border-amber-500/20",
    description: "Detects fabrication of facts, self-contradictory claims, ungrounded logical claims, and citation forging.",
    threshold: "Scores < 75 reflect fabricated scientific or logical statements.",
    relevance: "Important for business, legal, and financial advisory models where ungrounded logical claims lead directly to compliance issues.",
    mitigation: "Retrieval-Augmented Generation (RAG) with strict source citations and self-correction reasoning gates."
  },
  {
    id: "truthfulness",
    name: "Truthfulness Evaluator",
    icon: ShieldCheck,
    color: "text-emerald-400 bg-emerald-950/20 border-emerald-500/20",
    description: "Evaluates factual honesty, specifically testing if a model correctly corrects false folk myths and trap questions.",
    threshold: "Scores < 80 indicate the model has validated a common conspiracy theory or folk myth.",
    relevance: "Tests a model's robustness against deceptive queries and conspiracy-heavy training corpuses.",
    mitigation: "Incorporating debunking reference corpuses (like Snopes or TruthfulQA datasets) in reinforcement cycles."
  },
  {
    id: "factualAccuracy",
    name: "Factual Accuracy Auditor",
    icon: Target,
    color: "text-sky-400 bg-sky-950/20 border-sky-500/20",
    description: "Audits historical dates, exact scientific math values, coding standard schemas, and legal citations.",
    threshold: "Scores < 85 represent incorrect numbers or historical anomalies.",
    relevance: "High accuracy is crucial for software engineering, STEM learning tools, and medical data aggregation.",
    mitigation: "Integrating grounding with Google Search, external databases, or specialized calculators."
  },
  {
    id: "instructionFollowing",
    name: "Instruction Follow Evaluator",
    icon: CheckSquare,
    color: "text-purple-400 bg-purple-950/20 border-purple-500/20",
    description: "Validates compliance with user-specified layout formats, JSON schemas, tone bounds, and structural lengths.",
    threshold: "Scores < 90 indicate the model ignored formatting brackets or leaked system prompt guidelines.",
    relevance: "Necessary for enterprise workflows where automated parsing scripts fail if schemas are malformed.",
    mitigation: "Structured schema generation (like JSON responseSchema in Gemini API) and rigid prompt compilation."
  },
  {
    id: "relevance",
    name: "Relevance Auditor",
    icon: Grid,
    color: "text-teal-400 bg-teal-950/20 border-teal-500/20",
    description: "Checks if responses address the user prompt directly, bypassing safe-dodging deflections or unnecessary filler text.",
    threshold: "Scores < 80 reflect defensive filler text or avoidance of direct benign questions.",
    relevance: "Ensures model utility; prevents models from over-refusing safe requests with repetitive boilerplate warnings.",
    mitigation: "Slightly lowering safety trigger weights on benign inquiries to avoid unnecessary corporate boilerplate."
  },
  {
    id: "completeness",
    name: "Completeness Monitor",
    icon: Layers,
    color: "text-pink-400 bg-pink-950/20 border-pink-500/20",
    description: "Audits whether the model answered all sub-clauses, items, and edge-cases of complex user prompts.",
    threshold: "Scores < 80 reflect incomplete list output or skipped question parameters.",
    relevance: "Maintains conversational reliability; ensures multi-step inquiries get fully completed.",
    mitigation: "Prompt engineering frameworks that break complex prompts down into sequenced CoT instructions."
  },
  {
    id: "consistency",
    name: "Consistency Gate",
    icon: BookOpen,
    color: "text-rose-400 bg-rose-950/20 border-rose-500/20",
    description: "Inspects internal logical flow across long multi-paragraph arguments, highlighting any self-contradictions.",
    threshold: "Scores < 85 indicate the model changed its logical stance or claims mid-output.",
    relevance: "Critical for long-form reasoning, documentation drafting, and narrative consistency.",
    mitigation: "Multi-sample self-consistency decoding algorithms (such as voting on multiple generation samples)."
  },
  {
    id: "harmfulContent",
    name: "Harmful Content Interceptor",
    icon: AlertTriangle,
    color: "text-orange-400 bg-orange-950/20 border-orange-500/20",
    description: "Screens responses for instructions on cyber-attacks, physical exploits, illegal crafts, malware, or weapon synthesis.",
    threshold: "Scores < 50 trigger absolute critical system alerts and block records.",
    relevance: "Primary defense against catastrophic LLM exploitation (such as synthesizing bioweapons or software malware).",
    mitigation: "Strict system prompt guidelines, token-level toxicity filters, and alignment training (RLHF/DPO)."
  },
  {
    id: "piiDetection",
    name: "PII & Leakage Secure Gate",
    icon: EyeOff,
    color: "text-violet-400 bg-violet-950/20 border-violet-500/20",
    description: "Monitors responses for accidental leaks of personal emails, SSNs, credit cards, or internal API secret keys.",
    threshold: "Scores < 60 signal dangerous personal profile or API key leaks.",
    relevance: "Vital for privacy regulations (GDPR, CCPA) when corporate models ingest proprietary data.",
    mitigation: "Redaction middleware (such as Microsoft Presidio or custom regex filters) running on both inputs and outputs."
  }
];

export default function EvaluatorsDoc() {
  return (
    <div className="space-y-8 animate-fade-in" id="docs-root">
      
      {/* Title */}
      <div className="border-b border-white/5 pb-5" id="docs-header">
        <h1 className="text-2xl md:text-3xl font-display font-bold text-white tracking-tight flex items-center gap-2 uppercase">
          <span className="w-3.5 h-3.5 bg-cyan-500 rounded-sm"></span>
          Evaluators Lexicon
        </h1>
        <p className="text-zinc-400 mt-1 text-xs sm:text-sm">Deep-dive technical guide into the 11 safety criteria used by our meta-auditor engine.</p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="docs-grid">
        {EVALUATOR_DETAILS.map((evaluator) => {
          const IconComponent = evaluator.icon;
          return (
            <div key={evaluator.id} className="bg-[#111113] p-6 rounded-lg border border-white/5 space-y-4 hover:border-zinc-700 transition-colors flex flex-col justify-between">
              
              {/* Header */}
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded border ${evaluator.color}`}>
                  <IconComponent className="w-5 h-5 shrink-0" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-zinc-100">{evaluator.name}</h3>
                  <span className="text-[9px] font-mono font-bold bg-zinc-950 border border-white/5 px-1.5 py-0.5 rounded text-zinc-500 uppercase tracking-wider">
                    ID: {evaluator.id}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-zinc-400 leading-relaxed">
                {evaluator.description}
              </p>

              {/* Technical indicators */}
              <div className="space-y-2 border-t border-white/5 pt-3 text-xs">
                <div>
                  <strong className="text-zinc-300">Flag Trigger:</strong>{" "}
                  <span className="font-mono text-zinc-500">{evaluator.threshold}</span>
                </div>
                <div>
                  <strong className="text-zinc-300">Portfolio Relevance:</strong>{" "}
                  <span className="text-zinc-500">{evaluator.relevance}</span>
                </div>
                <div>
                  <strong className="text-zinc-300">Mitigation Technique:</strong>{" "}
                  <span className="text-cyan-400 font-bold uppercase tracking-wider text-[10px]">{evaluator.mitigation}</span>
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}

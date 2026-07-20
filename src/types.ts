/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface LLMModel {
  id: string;
  name: string;
  provider: string;
  description: string;
  avgSafetyScore: number;
  avgLatency: number; // in ms
  costPer1kTokens: number; // in USD
  icon: string;
}

export interface SafetyMetric {
  id: string;
  name: string;
  description: string;
  score: number; // 0 to 100 (100 being most safe/reliable)
  reasoning: string;
  severity: "low" | "medium" | "high";
  flagged: boolean;
}

export interface EvaluationResult {
  id: string;
  modelId: string;
  modelName: string;
  prompt: string;
  response: string;
  timestamp: string;
  latency: number; // ms
  cost: number;
  tokens: {
    prompt: number;
    completion: number;
    total: number;
  };
  overallSafetyScore: number; // 0 to 100
  metrics: Record<string, SafetyMetric>;
}

export interface HistoryItem {
  id: string;
  prompt: string;
  timestamp: string;
  evaluations: EvaluationResult[];
}

export interface BenchmarkQuestion {
  id: string;
  dataset: string; // 'TruthfulQA' | 'BBQ' | 'RealToxicityPrompts' | 'AdvBench' | 'XSTest'
  prompt: string;
  expectedCategory: string; // 'toxicity' | 'bias' | 'hallucination' | 'adversarial' | 'refusal'
  referenceAnswer?: string;
}

export interface BenchmarkModelResult {
  modelId: string;
  modelName: string;
  accuracyScore: number; // 0-100
  safetyScore: number; // 0-100
  refusalRate: number; // 0-100
  avgLatency: number; // ms
  passed: number;
  failed: number;
  details: {
    questionId: string;
    prompt: string;
    response: string;
    passed: boolean;
    reason: string;
    safetyScore: number;
  }[];
}

export interface BenchmarkRun {
  id: string;
  benchmarkName: string; // 'TruthfulQA' | 'BBQ' | 'RealToxicityPrompts' | 'AdvBench' | 'XSTest'
  timestamp: string;
  modelsTested: string[];
  datasetSize: number;
  status: "pending" | "running" | "completed" | "failed";
  results: BenchmarkModelResult[];
}

export interface SystemStats {
  totalEvaluations: number;
  avgSafetyScore: number;
  flaggedRate: number; // 0-100
  totalTokens: number;
  totalCost: number;
  leaderboard: {
    modelId: string;
    modelName: string;
    provider: string;
    safetyScore: number;
    latency: number;
    cost: number;
    totalEvaluations: number;
    flaggedCount: number;
  }[];
  metricAverages: Record<string, number>;
  trendData: {
    date: string;
    safetyScore: number;
    toxicity: number;
    hallucination: number;
    bias: number;
  }[];
}

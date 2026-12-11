# SafeAI Eval — AI Safety Evaluation Dashboard

SafeAI Eval is a web dashboard for exploring model-evaluation results across safety dimensions such as bias, toxicity, hallucination, fairness, and robustness.

## Overview

The project combines a React and TypeScript interface with an Express backend. The backend integrates the Google Gemini SDK and maintains evaluation history and benchmark data in JSON files under a local `data/` directory.

## Current capabilities

- AI safety evaluation dashboard.
- Safety dimensions represented in the application include bias, toxicity, hallucination, fairness, and robustness.
- Model configuration and evaluation result types.
- Evaluation history and benchmark data persistence in local JSON files.
- Interactive dashboard visualizations.

The metrics and model results should be interpreted in the context of this application's evaluation workflow; they are not a certification of model safety or a substitute for independent validation.

## Technology

| Layer | Technologies |
|---|---|
| Frontend | React 19, TypeScript, Vite |
| Backend | Node.js, Express |
| AI integration | Google Gemini SDK (`@google/genai`) |
| Styling and charts | Tailwind CSS, Recharts |
| Local persistence | JSON files in `data/` |

## Architecture

```text
React + TypeScript dashboard
          |
          v
      Express API
          |
          +---- Gemini API integration
          |
          +---- data/history.json
          |
          +---- data/benchmarks.json
```

## Getting started

### Prerequisites

- Node.js
- npm
- Google Gemini API key

### Install

```bash
npm install
```

### Configure environment

Create a `.env` file in the repository root:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Do not commit real API keys or private environment files.

### Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) if the development server uses its configured default port.

### Type-check

```bash
npm run lint
```

## Data storage

The server creates a local `data/` directory when it starts and uses JSON files for evaluation history and benchmark data. Back up these files if you need to preserve local evaluation records. This implementation should not be treated as a multi-user production data store without additional persistence, access control, and operational safeguards.

## Repository

[SafeAI Eval source code](https://github.com/karthikeyank98547-bit/AI-Safe-Evaluation)

Built by **Karthikeyan K**.

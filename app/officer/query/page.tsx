"use client";

import { useState } from "react";
import { SAMPLE_NL_QUERIES } from "@/lib/demo-data";
import { Sparkles, Send, ShieldCheck, Code2, FileCheck, Clock, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function NLQueryPage() {
  const [prompt, setPrompt] = useState("");
  const [selectedIdx, setSelectedIdx] = useState<number | null>(0);
  const [generating, setGenerating] = useState(false);

  function runSuggestion(idx: number) {
    setPrompt(SAMPLE_NL_QUERIES[idx].prompt);
    setGenerating(true);
    setTimeout(() => {
      setSelectedIdx(idx);
      setGenerating(false);
    }, 900);
  }

  function submit() {
    // Map prompt to closest suggestion
    const lc = prompt.toLowerCase();
    const idx = SAMPLE_NL_QUERIES.findIndex((q) => lc.split(" ").some((w) => w.length > 4 && q.prompt.toLowerCase().includes(w)));
    setGenerating(true);
    setTimeout(() => {
      setSelectedIdx(idx >= 0 ? idx : 0);
      setGenerating(false);
    }, 900);
  }

  const current = selectedIdx !== null ? SAMPLE_NL_QUERIES[selectedIdx] : null;

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 space-y-6">
      <div>
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-ink-500">
          <Sparkles className="h-3 w-3 text-brand-primary" />
          Ask NRIP
        </div>
        <h1 className="font-display text-3xl font-semibold text-ink-900 mt-1">Natural-language queries, with guardrails</h1>
        <p className="mt-2 text-ink-600 max-w-3xl text-pretty">
          Ask a question in plain English. The self-hosted LLM converts it into SQL the system executes under your authorisation scope.
          The LLM never sees raw data — only the schema, curated policy docs, and your question.
          Every query is guardrailed, every answer is cited, and every call is audited.
        </p>
      </div>

      {/* Input */}
      <div className="bg-white border border-ink-200 rounded-xl shadow-card p-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-brand-primary ml-1" />
          <input
            type="text"
            placeholder="e.g. Show me top 10 businesses under-declaring in Kumasi this quarter"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            className="flex-1 border-0 bg-transparent text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none focus:ring-0"
          />
          <button
            onClick={submit}
            disabled={!prompt || generating}
            className="btn-primary text-xs disabled:opacity-50"
          >
            {generating ? (
              <>
                <span className="animate-pulse">Thinking</span>
              </>
            ) : (
              <>
                Run <Send className="h-3 w-3" />
              </>
            )}
          </button>
        </div>
        <div className="mt-3 pt-3 border-t border-ink-100 flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-3 text-[11px] text-ink-500">
            <span className="inline-flex items-center gap-1"><ShieldCheck className="h-3 w-3 text-brand-primary" /> Scope: GRA LTU</span>
            <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> Rate limit: 20/min</span>
            <span className="inline-flex items-center gap-1"><FileCheck className="h-3 w-3" /> Audit ON</span>
          </div>
          <div className="text-[11px] text-ink-500">Model: <span className="font-mono text-ink-700">llama-3.3-70b-instruct-q4</span> · vLLM · Hetzner AI zone</div>
        </div>
      </div>

      {/* Suggestions */}
      <div>
        <div className="text-xs uppercase tracking-wider text-ink-500 mb-2">Try one of these</div>
        <div className="grid md:grid-cols-3 gap-2">
          {SAMPLE_NL_QUERIES.map((s, i) => (
            <button
              key={i}
              onClick={() => runSuggestion(i)}
              className={cn(
                "text-left p-3 rounded-md border text-sm transition-all",
                selectedIdx === i && !generating
                  ? "bg-brand-primary/5 border-brand-primary/40 text-ink-900"
                  : "bg-white border-ink-200 text-ink-700 hover:border-ink-300 hover:bg-ink-50"
              )}
            >
              <div className="inline-flex items-center gap-1.5 text-xs text-brand-primary font-medium mb-1">
                <Sparkles className="h-3 w-3" /> Suggestion {i + 1}
              </div>
              "{s.prompt}"
            </button>
          ))}
        </div>
      </div>

      {/* Result */}
      {current && !generating && (
        <div className="space-y-4 animate-fade-in">
          {/* Prompt echo */}
          <div className="bg-ink-900 text-ink-100 rounded-lg p-5">
            <div className="text-[10px] uppercase tracking-wider text-ink-400 mb-1">You asked</div>
            <div className="text-sm">"{current.prompt}"</div>
          </div>

          {/* Generated SQL */}
          <div className="bg-white border border-ink-200 rounded-lg overflow-hidden shadow-card">
            <div className="px-5 py-3 border-b border-ink-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Code2 className="h-4 w-4 text-ink-500" />
                <h3 className="font-medium text-ink-900 text-sm">Generated query</h3>
                <span className="pill pill-success text-[10px]">
                  <ShieldCheck className="h-2.5 w-2.5" /> Static analysis passed
                </span>
                <span className="pill pill-info text-[10px]">
                  Authz: {current.authzOutcome}
                </span>
              </div>
              <span className="text-[10px] text-ink-500 font-mono">{current.rowCount} row{current.rowCount === 1 ? "" : "s"} returned</span>
            </div>
            <pre className="text-xs font-mono bg-ink-50 p-5 overflow-x-auto text-ink-900 border-b border-ink-200">
{current.generatedSql}
            </pre>
            <div className="px-5 py-3 bg-white">
              <div className="text-[10px] uppercase tracking-wider text-ink-500 mb-1">Plain-English explanation</div>
              <p className="text-sm text-ink-700 leading-relaxed text-pretty">{current.explanation}</p>
            </div>
          </div>

          {/* Results */}
          <div className="bg-white border border-ink-200 rounded-lg shadow-card overflow-hidden">
            <div className="px-5 py-3 border-b border-ink-200 flex items-center justify-between">
              <h3 className="font-medium text-ink-900 text-sm">Results</h3>
              <div className="flex items-center gap-2 text-[10px] text-ink-500">
                <span>Cited from:</span>
                {current.citations.map((c) => (
                  <code key={c} className="font-mono bg-ink-100 px-1.5 py-0.5 rounded">{c}</code>
                ))}
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="data-grid">
                <thead>
                  <tr>
                    {Object.keys(current.results[0]).map((k) => (
                      <th key={k}>{k.replace(/([A-Z])/g, " $1").replace(/^./, (s) => s.toUpperCase())}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {current.results.map((row, i) => (
                    <tr key={i}>
                      {Object.values(row).map((v, j) => (
                        <td key={j} className="font-mono tabular-nums">{String(v)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Guardrails transparency */}
          <div className="bg-brand-primary/5 border border-brand-primary/20 rounded-lg p-5">
            <div className="flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-brand-primary shrink-0 mt-0.5" />
              <div>
                <h3 className="font-medium text-ink-900">How this was kept safe</h3>
                <ul className="mt-2 space-y-1.5 text-sm text-ink-700">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-3.5 w-3.5 text-brand-primary shrink-0 mt-0.5" />
                    <span>Prompt classified as in-scope (revenue/compliance). Prompt-injection check: passed.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-3.5 w-3.5 text-brand-primary shrink-0 mt-0.5" />
                    <span>Generated SQL statically analysed: no DROP / DELETE / unfiltered read. Row estimate under officer cap.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-3.5 w-3.5 text-brand-primary shrink-0 mt-0.5" />
                    <span>Query executed by a privileged service under your RLS scope — LLM never touched raw data.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-3.5 w-3.5 text-brand-primary shrink-0 mt-0.5" />
                    <span>Column-level redaction applied (TINs masked). Sensitive columns filtered per your clearance.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-3.5 w-3.5 text-brand-primary shrink-0 mt-0.5" />
                    <span>Full call logged to <code className="font-mono bg-white px-1 rounded">llm_queries</code> (prompt, SQL, outcome, row count, model version, guardrail flags).</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

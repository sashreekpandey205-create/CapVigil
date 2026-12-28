"use client";

import type { BenchmarkSummary } from "@/types/financial";

interface BenchmarkViewProps {
  benchmark: BenchmarkSummary | null;
  loading: boolean;
  error: string | null;
}

export function BenchmarkView({ benchmark, loading, error }: BenchmarkViewProps) {
  if (loading) {
    return (
      <div className="rounded-lg border border-[#E5E7EB] bg-white p-8 text-center text-xs text-[#474647]/65">
        Loading 20-report evaluation benchmark...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-md border border-[#F45D01]/35 bg-[#F45D01]/8 px-4 py-3 text-xs text-[#c24100]">
        {error}
      </div>
    );
  }

  if (!benchmark) {
    return null;
  }

  return (
    <div className="space-y-5">
      {/* Header Summary */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs text-[#474647]/65">
            Hybrid RAG (BM25 + BGE-Small + FAISS) · 3-Agent LangGraph Evaluation
          </p>
          <h1 className="mt-0.5 text-xl font-semibold text-[#474647] tracking-tight">
            {benchmark.filings_evaluated}-Report SEC & NSE Accuracy Benchmark
          </h1>
        </div>
        <span className="text-xs font-mono px-2.5 py-1 rounded border border-[#E5E7EB] bg-[#F7F8FA] text-[#474647]">
          Avg CPU Latency: {benchmark.avg_latency_sec.toFixed(1)}s · Anomaly Recall:{" "}
          {benchmark.anomaly_recall !== null ? `${benchmark.anomaly_recall}%` : "—"}
        </span>
      </div>

      {/* 4-Column Hairline KPI Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 border border-[#E5E7EB] rounded-lg bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#E5E7EB]">
        <div className="p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#474647]/60">
            Ratio Extraction Accuracy
          </p>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="text-2xl font-semibold tabular-nums text-[#474647]">
              {benchmark.ratio_extraction_accuracy !== null
                ? `${benchmark.ratio_extraction_accuracy}%`
                : "—"}
            </span>
            <span
              className="text-[11px] font-mono font-medium px-1.5 py-0.5 rounded"
              style={{ backgroundColor: "rgba(151, 204, 4, 0.16)", color: "#4d6b00" }}
            >
              20 Reports
            </span>
          </div>
          <p className="mt-2.5 text-[11px] text-[#474647]/65">
            10 US SEC + 10 Indian NSE quarterly reports
          </p>
        </div>

        <div className="p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#474647]/60">
            Citation Coverage Rate
          </p>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="text-2xl font-semibold tabular-nums text-[#474647]">
              {benchmark.citation_coverage_rate !== null
                ? `${benchmark.citation_coverage_rate}%`
                : "—"}
            </span>
            <span
              className="text-[11px] font-mono font-medium px-1.5 py-0.5 rounded"
              style={{ backgroundColor: "rgba(45, 125, 210, 0.14)", color: "#1d5fa3" }}
            >
              Verified
            </span>
          </div>
          <p className="mt-2.5 text-[11px] text-[#474647]/65">
            Claims grounded with verbatim page quotes
          </p>
        </div>

        <div className="p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#474647]/60">
            Page Citation Accuracy
          </p>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="text-2xl font-semibold tabular-nums text-[#474647]">
              {benchmark.page_citation_accuracy !== null
                ? `${benchmark.page_citation_accuracy}%`
                : "—"}
            </span>
          </div>
          <p className="mt-2.5 text-[11px] text-[#474647]/65">
            Exact page-number match against ground truth
          </p>
        </div>

        <div className="p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#474647]/60">
            Avg Hallucination Rate
          </p>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="text-2xl font-semibold tabular-nums text-[#474647]">
              {benchmark.avg_hallucination_rate_pct !== null
                ? `${benchmark.avg_hallucination_rate_pct}%`
                : "—"}
            </span>
            <span
              className="text-[11px] font-mono font-medium px-1.5 py-0.5 rounded"
              style={{ backgroundColor: "rgba(151, 204, 4, 0.16)", color: "#4d6b00" }}
            >
              Low
            </span>
          </div>
          <p className="mt-2.5 text-[11px] text-[#474647]/65">
            Flagged by deterministic quote verifier
          </p>
        </div>
      </section>

      {/* Per-Filing Table */}
      <div className="rounded-lg border border-[#E5E7EB] bg-white p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#474647]/70">
            Per-Filing Evaluation Results ({benchmark.per_filing.length} Filings)
          </h3>
          <span className="text-[11px] font-mono text-[#474647]/60">
            Model: qwen2.5:3b (local)
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E5E7EB] text-[11px] font-medium text-[#474647]/60">
                <th className="py-2 pr-3 font-medium">Filing</th>
                <th className="py-2 px-3 font-medium">Ticker</th>
                <th className="py-2 px-3 font-medium text-right">Ratios Matched</th>
                <th className="py-2 px-3 font-medium text-right">Page Hits</th>
                <th className="py-2 px-3 font-medium text-right">Citations</th>
                <th className="py-2 px-3 font-medium text-right">Hallucination</th>
                <th className="py-2 pl-3 font-medium text-right">Latency</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] text-xs tabular-nums">
              {benchmark.per_filing.map((item) => (
                <tr key={item.filing_id} className="hover:bg-[#F7F8FA]/70">
                  <td className="py-2.5 pr-3 font-mono text-[11px] font-medium text-[#474647]">
                    {item.filing_id}
                  </td>
                  <td className="py-2.5 px-3 font-medium text-[#2D7DD2]">
                    {item.ticker}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono">
                    {item.ratios_matched}/{item.ratios_total}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono">
                    {item.page_hits}/{item.ratios_total}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono">
                    {item.cited_items}/{item.total_items}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono">
                    <span
                      className="px-1.5 py-0.5 rounded text-[11px]"
                      style={{
                        backgroundColor:
                          (item.hallucination_rate ?? 0) === 0
                            ? "rgba(151, 204, 4, 0.16)"
                            : "rgba(238, 185, 2, 0.2)",
                        color:
                          (item.hallucination_rate ?? 0) === 0 ? "#4d6b00" : "#856400",
                      }}
                    >
                      {item.hallucination_rate !== null ? `${item.hallucination_rate}%` : "—"}
                    </span>
                  </td>
                  <td className="py-2.5 pl-3 text-right font-mono text-[#474647]/70">
                    {item.latency_sec.toFixed(1)}s
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

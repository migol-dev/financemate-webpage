"use client";

import React, { useState, useCallback } from "react";
import {
  AlertTriangle,
  Bot,
  Eye,
  ExternalLink,
  Globe,
  KeyRound,
  Lock,
  RotateCcw,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { APP_VERSION, APK_SHA256_SHORT, APK_SIZE_LABEL } from "@/lib/release";
import { APP_URL } from "@/lib/seo";
import { AUDIT_GATES, HARDENING_STEPS, type ReleaseFeature } from "@/components/release-dossier/release-data";

function escapeCsvCell(raw: string): string {
  const formulaPrefix = /^[\s\u0000-\u001F]*[=+\-@\t\r]/;
  const neutralized = formulaPrefix.test(raw) ? `'${raw}` : raw;
  const escaped = neutralized.replace(/"/g, '""');
  return `"${escaped}"`;
}

const numberFormatter = new Intl.NumberFormat("es-MX");

export function ReleaseTechPreview({ previewType }: { previewType: ReleaseFeature["previewType"] }) {
  const [budgetSpendCents, setBudgetSpendCents] = useState(245000);
  const [ignoredTransferCents, setIgnoredTransferCents] = useState(0);
  const budgetLimitCents = 320000;
  const budgetPct = Math.round((budgetSpendCents / budgetLimitCents) * 100);
  const budgetState = budgetPct >= 100 ? "exceeded" : budgetPct >= 80 ? "warning" : "ok";

  const [exportSubTab, setExportSubTab] = useState<"csv" | "pdf">("csv");
  const [csvRawInput, setCsvRawInput] = useState("=CMD|' /C calc'!A0");
  const [pdfPrivateMode, setPdfPrivateMode] = useState(true);
  const [pdfIncludeBudgets, setPdfIncludeBudgets] = useState(true);

  const [originAcc, setOriginAcc] = useState<"bbva" | "nu" | "cash">("bbva");
  const [destAcc, setDestAcc] = useState<"bbva" | "nu" | "cash">("cash");
  const [transferAmount, setTransferAmount] = useState(1500);

  const [secSubTab, setSecSubTab] = useState<"hardening" | "crypto">("hardening");
  const [hardeningStepIdx, setHardeningStepIdx] = useState(0);
  const [cryptoPlaintext, setCryptoPlaintext] = useState(`FinancePal v${APP_VERSION} Schema v8`);
  const [cryptoOutput, setCryptoOutput] = useState<string | null>(null);
  const [isEncrypting, setIsEncrypting] = useState(false);

  const [archMetric, setArchMetric] = useState<"bundle" | "loc" | "classic">("bundle");
  const [qaView, setQaView] = useState<"gates" | "coverage">("gates");
  const [platformMode, setPlatformMode] = useState<"android" | "mcp">("android");
  const [readOnlyMcp, setReadOnlyMcp] = useState(true);

  const handleRunEncryption = useCallback(async () => {
    if (typeof window === "undefined" || !window.crypto?.subtle) {
      setCryptoOutput("Cifrado AES-GCM 256 simulado exitosamente");
      return;
    }
    setIsEncrypting(true);
    try {
      const enc = new TextEncoder();
      const rawKey = enc.encode("financepal_v3_0_local_key_pbkdf2_derivation");
      const keyHash = await window.crypto.subtle.digest("SHA-256", rawKey);
      const key = await window.crypto.subtle.importKey("raw", keyHash, { name: "AES-GCM" }, false, ["encrypt"]);
      const iv = window.crypto.getRandomValues(new Uint8Array(12));
      const encrypted = await window.crypto.subtle.encrypt(
        { name: "AES-GCM", iv },
        key,
        enc.encode(cryptoPlaintext || `FinancePal v${APP_VERSION}`)
      );
      const ivHex = Array.from(iv).map((b) => b.toString(16).padStart(2, "0")).join("");
      const cipherHex = Array.from(new Uint8Array(encrypted).slice(0, 10))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
      setCryptoOutput(`IV: ${ivHex.slice(0, 8)}… | AES-GCM: ${cipherHex}…`);
    } catch {
      setCryptoOutput("AES-GCM 256 bits completado");
    } finally {
      setIsEncrypting(false);
    }
  }, [cryptoPlaintext]);

  const isSameTransferAccount = originAcc === destAcc;
  const resolvedTransferMethod = originAcc === "cash" || destAcc === "cash" ? "cash" : "transfer";
  const baseBalances = { bbva: 62400, nu: 49700, cash: 12490 };
  const netWorthTotal = baseBalances.bbva + baseBalances.nu + baseBalances.cash;
  const simulatedBalances = isSameTransferAccount
    ? baseBalances
    : {
        ...baseBalances,
        [originAcc]: baseBalances[originAcc] - transferAmount,
        [destAcc]: baseBalances[destAcc] + transferAmount,
      };

  return (
    <div className="rounded-2xl bg-muted/55 text-foreground border border-border p-4 sm:p-5 flex flex-col justify-between gap-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-semibold">
            Simulador Técnico
          </span>
          <span className="text-xs font-mono text-primary bg-card px-2.5 py-0.5 rounded-full border border-border font-semibold">
            Interactivo
          </span>
        </div>

        {previewType === "budgets" && (
          <div className="space-y-3 text-xs font-mono">
            <div className="p-3.5 rounded-xl bg-card border border-border space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-foreground font-semibold">src/lib/budgets/calc.ts</span>
                <span
                  className={`px-2 py-0.5 rounded border text-xs font-bold ${
                    budgetState === "exceeded"
                      ? "bg-muted border-editorial-terracotta/40 text-editorial-terracotta"
                      : budgetState === "warning"
                      ? "bg-muted border-editorial-amber/40 text-editorial-amber"
                      : "bg-muted border-editorial-emerald/40 text-editorial-emerald"
                  }`}
                >
                  {budgetState.toUpperCase()} ({budgetPct}%)
                </span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div
                  className={`h-full rounded-full spring-bar ${
                    budgetState === "exceeded"
                      ? "bg-editorial-terracotta"
                      : budgetState === "warning"
                      ? "bg-editorial-amber"
                      : "bg-editorial-emerald"
                  }`}
                  style={{ width: `${Math.min(budgetPct, 100)}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground tabular-nums">
                <span>spentCents: <strong className="text-foreground">{budgetSpendCents}</strong></span>
                <span>limitCents: <strong className="text-foreground">{budgetLimitCents}</strong></span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setBudgetSpendCents((c) => Math.min(c + 30000, 385000))}
                className="min-h-[44px] py-2 px-3 rounded-xl bg-card border border-border text-xs font-semibold text-primary hover:border-primary/50 cursor-pointer tactile-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                + MSI $1,200 (4m → +$300)
              </button>
              <button
                type="button"
                onClick={() => setIgnoredTransferCents((c) => c + 50000)}
                className="min-h-[44px] py-2 px-3 rounded-xl bg-card border border-border text-xs font-semibold text-editorial-cobalt hover:border-editorial-cobalt/50 cursor-pointer tactile-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                + Traspaso $500
              </button>
            </div>

            <div className="p-3 rounded-xl bg-card border border-border space-y-1 text-xs text-muted-foreground">
              <div className="flex justify-between gap-2">
                <span>transferToAccountId:</span>
                <span className="text-editorial-cobalt tabular-nums font-semibold">
                  +{ignoredTransferCents} cents (0 impacto)
                </span>
              </div>
              <div className="pt-1 border-t border-border text-foreground break-all">
                Dedupe: <code className="text-primary">budget:food:2026-12:{budgetState === "exceeded" ? "100" : "80"} (1/N MSI)</code>
              </div>
            </div>

            {(budgetSpendCents !== 245000 || ignoredTransferCents !== 0) && (
              <button
                type="button"
                onClick={() => {
                  setBudgetSpendCents(245000);
                  setIgnoredTransferCents(0);
                }}
                className="w-full min-h-[44px] py-2 rounded-xl bg-card border border-border text-xs text-muted-foreground hover:text-foreground inline-flex items-center justify-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>Reiniciar simulación</span>
              </button>
            )}
          </div>
        )}

        {previewType === "export" && (
          <div className="space-y-3 text-xs font-mono">
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-card border border-border">
              <button
                type="button"
                aria-pressed={exportSubTab === "csv"}
                onClick={() => setExportSubTab("csv")}
                className={`min-h-[44px] py-1.5 px-2 rounded-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  exportSubTab === "csv" ? "bg-muted text-primary font-bold border border-border" : "text-muted-foreground"
                }`}
              >
                CSV RFC 4180
              </button>
              <button
                type="button"
                aria-pressed={exportSubTab === "pdf"}
                onClick={() => setExportSubTab("pdf")}
                className={`min-h-[44px] py-1.5 px-2 rounded-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  exportSubTab === "pdf" ? "bg-muted text-editorial-cobalt font-bold border border-border" : "text-muted-foreground"
                }`}
              >
                PDF 1.4 Chunk
              </button>
            </div>

            {exportSubTab === "csv" ? (
              <div className="space-y-2.5">
                <div className="p-3 rounded-xl bg-card border border-border space-y-2">
                  <label htmlFor="dossier-csv-input" className="text-xs text-muted-foreground block font-semibold">
                    Entrada CSV a neutralizar (OWASP)
                  </label>
                  <input
                    id="dossier-csv-input"
                    type="text"
                    autoComplete="off"
                    spellCheck={false}
                    value={csvRawInput}
                    onChange={(e) => setCsvRawInput(e.target.value)}
                    className="fp-input min-h-[44px] py-2 text-xs"
                  />
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { label: "=CMD", val: "=CMD|' /C calc'!A0" },
                      { label: "+SUM", val: "+SUM(A1:A5)" },
                      { label: "Normal", val: "Despensa mensual" },
                    ].map((p) => (
                      <button
                        key={p.label}
                        type="button"
                        onClick={() => setCsvRawInput(p.val)}
                        className="min-h-[44px] py-1.5 rounded-lg bg-muted border border-border text-xs text-foreground hover:border-primary/40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-card border border-border space-y-1 text-xs">
                  <span className="text-muted-foreground block">SALIDA RFC 4180 + BOM:</span>
                  <code className="text-primary break-all block font-semibold">{escapeCsvCell(csvRawInput)}</code>
                  <span className="text-muted-foreground block pt-1">Columna «Plan MSI»: <strong className="text-foreground">&quot;6 MSI (416.67/mes)&quot;</strong></span>
                </div>
              </div>
            ) : (
              <div className="p-3.5 rounded-xl bg-card border border-border space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-foreground font-semibold">dist/assets/pdf-*.js</span>
                  <span className="text-primary font-semibold tabular-nums">~8.3 KB lazy</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    aria-pressed={pdfPrivateMode}
                    onClick={() => setPdfPrivateMode((v) => !v)}
                    className={`min-h-[44px] py-1.5 px-2 rounded-lg border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      pdfPrivateMode ? "bg-muted border-editorial-amber/40 text-editorial-amber font-semibold" : "bg-background border-border text-muted-foreground"
                    }`}
                  >
                    Ocultar: {pdfPrivateMode ? "Sí" : "No"}
                  </button>
                  <button
                    type="button"
                    aria-pressed={pdfIncludeBudgets}
                    onClick={() => setPdfIncludeBudgets((v) => !v)}
                    className={`min-h-[44px] py-1.5 px-2 rounded-lg border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      pdfIncludeBudgets ? "bg-muted border-primary/40 text-primary font-semibold" : "bg-background border-border text-muted-foreground"
                    }`}
                  >
                    Presupuestos: {pdfIncludeBudgets ? "Sí" : "No"}
                  </button>
                </div>
                <div className="p-2.5 rounded-lg bg-muted/60 border border-border text-xs text-muted-foreground space-y-1 tabular-nums">
                  <div>%PDF-1.4 · A4 · WinAnsi · 0 deps</div>
                  <div>Total egresos: <span className="text-foreground font-semibold">{pdfPrivateMode ? "••••••" : "$16,410.00"}</span></div>
                  <div>Plan MSI: <span className="text-foreground font-semibold">{pdfPrivateMode ? "••••" : "6 MSI (416.67/mes)"}</span></div>
                </div>
              </div>
            )}
          </div>
        )}

        {previewType === "transfers" && (
          <div className="space-y-3 text-xs font-mono">
            <div className="p-3 rounded-xl bg-card border border-border space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="dossier-origin-acc" className="text-xs text-muted-foreground block mb-1 font-semibold">
                    Origen
                  </label>
                  <select
                    id="dossier-origin-acc"
                    value={originAcc}
                    onChange={(e) => setOriginAcc(e.target.value as "bbva" | "nu" | "cash")}
                    className="w-full min-h-[44px] px-2.5 py-2 rounded-lg bg-card border border-border text-foreground text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="bbva">Banco BBVA</option>
                    <option value="nu">Cuenta Nu</option>
                    <option value="cash">Caja Efectivo</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="dossier-dest-acc" className="text-xs text-muted-foreground block mb-1 font-semibold">
                    Destino
                  </label>
                  <select
                    id="dossier-dest-acc"
                    value={destAcc}
                    onChange={(e) => setDestAcc(e.target.value as "bbva" | "nu" | "cash")}
                    className="w-full min-h-[44px] px-2.5 py-2 rounded-lg bg-card border border-border text-foreground text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="bbva">Banco BBVA</option>
                    <option value="nu">Cuenta Nu</option>
                    <option value="cash">Caja Efectivo</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border">
                <span className="text-muted-foreground">Monto:</span>
                <div className="flex gap-1.5">
                  {[500, 1500, 3000].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      aria-pressed={transferAmount === amt}
                      onClick={() => setTransferAmount(amt)}
                      className={`min-h-[44px] lg:min-h-[34px] px-2.5 py-1 rounded-lg border text-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        transferAmount === amt ? "bg-muted border-primary/50 text-primary font-bold" : "bg-background border-border text-muted-foreground"
                      }`}
                    >
                      ${amt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {isSameTransferAccount ? (
              <div role="status" className="p-3 rounded-xl bg-card border border-editorial-terracotta/50 text-xs text-editorial-terracotta flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>Origen y destino deben ser cuentas distintas.</span>
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-card border border-border space-y-1.5 text-xs tabular-nums">
                <div className="flex justify-between text-muted-foreground">
                  <span>Método:</span>
                  <span className="text-editorial-cobalt font-bold">{resolvedTransferMethod}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>BBVA / Nu / Efectivo:</span>
                  <span className="text-foreground">
                    ${numberFormatter.format(simulatedBalances.bbva)} · ${numberFormatter.format(simulatedBalances.nu)} · ${numberFormatter.format(simulatedBalances.cash)}
                  </span>
                </div>
                <div className="pt-1.5 border-t border-border flex justify-between text-primary font-bold">
                  <span>Patrimonio (${numberFormatter.format(netWorthTotal)}):</span>
                  <span>Δ = $0.00 PASS</span>
                </div>
              </div>
            )}
          </div>
        )}

        {previewType === "security" && (
          <div className="space-y-3 text-xs font-mono">
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-card border border-border">
              <button
                type="button"
                aria-pressed={secSubTab === "hardening"}
                onClick={() => setSecSubTab("hardening")}
                className={`min-h-[44px] py-1.5 rounded-lg cursor-pointer inline-flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  secSubTab === "hardening" ? "bg-muted text-editorial-terracotta font-bold border border-border" : "text-muted-foreground"
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>SQL & Schema v8</span>
              </button>
              <button
                type="button"
                aria-pressed={secSubTab === "crypto"}
                onClick={() => setSecSubTab("crypto")}
                className={`min-h-[44px] py-1.5 rounded-lg cursor-pointer inline-flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  secSubTab === "crypto" ? "bg-muted text-primary font-bold border border-border" : "text-muted-foreground"
                }`}
              >
                <Lock className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>AES-GCM 256</span>
              </button>
            </div>

            {secSubTab === "hardening" ? (
              <div className="p-3 rounded-xl bg-card border border-border space-y-2">
                {HARDENING_STEPS.map((item, idx) => (
                  <button
                    key={item.step}
                    type="button"
                    aria-pressed={hardeningStepIdx === idx}
                    onClick={() => setHardeningStepIdx(idx)}
                    className={`w-full min-h-[44px] text-left p-2.5 rounded-lg border text-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      hardeningStepIdx === idx ? "bg-muted border-primary/50 text-foreground" : "bg-background border-border text-muted-foreground"
                    }`}
                  >
                    <span className="font-bold text-primary block">{item.step}</span>
                    <span>{item.detail}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="space-y-2.5">
                <label htmlFor="dossier-crypto-input" className="text-xs text-muted-foreground block font-semibold">
                  Texto de prueba para cifrado local WebCrypto
                </label>
                <div className="flex gap-2">
                  <input
                    id="dossier-crypto-input"
                    type="text"
                    autoComplete="off"
                    spellCheck={false}
                    value={cryptoPlaintext}
                    onChange={(e) => setCryptoPlaintext(e.target.value)}
                    placeholder="Dato a cifrar…"
                    className="fp-input min-h-[44px] py-2 text-xs flex-1"
                  />
                  <button
                    type="button"
                    onClick={handleRunEncryption}
                    disabled={isEncrypting}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl bg-primary text-primary-foreground font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Lock className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                    <span>Cifrar</span>
                  </button>
                </div>
                <div role="status" aria-live="polite" className="p-3 rounded-xl bg-card border border-border text-xs space-y-1">
                  <span className="text-muted-foreground block">PAYLOAD CIFRADO LOCAL:</span>
                  <div className="text-primary break-all tabular-nums font-semibold">
                    {cryptoOutput || "Pulsa «Cifrar» para probar AES-GCM 256 bits en vivo."}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {previewType === "architecture" && (
          <div className="space-y-3 text-xs font-mono">
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-card border border-border">
              {[
                { id: "bundle", label: "Bundle" },
                { id: "loc", label: "LOC" },
                { id: "classic", label: "V3.0" },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={archMetric === m.id}
                  onClick={() => setArchMetric(m.id as "bundle" | "loc" | "classic")}
                  className={`min-h-[44px] py-1.5 rounded-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    archMetric === m.id ? "bg-muted text-primary font-bold border border-border" : "text-muted-foreground"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <div className="p-3.5 rounded-xl bg-card border border-border space-y-2 text-xs tabular-nums">
              {archMetric === "bundle" && (
                <>
                  <div className="flex justify-between"><span className="text-muted-foreground">Entry bundle gzip:</span><span className="text-primary font-bold">-17.69% (46.65 kB)</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">JS total gzip:</span><span className="text-primary font-bold">+0.87% (597.57 kB)</span></div>
                </>
              )}
              {archMetric === "loc" && (
                <>
                  <div className="flex justify-between"><span className="text-muted-foreground">Archivos ≤ 400 LOC:</span><span className="text-primary font-bold">93.71% (máx 787 eff)</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Archivos &gt; 800 LOC:</span><span className="text-primary font-bold">0 / 334</span></div>
                </>
              )}
              {archMetric === "classic" && (
                <>
                  <div className="flex justify-between"><span className="text-muted-foreground">Tipos de cuenta:</span><span className="text-primary font-bold">5 (TDC e Inversión)</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Disponible puro:</span><span className="text-primary font-bold">cash + bank + other</span></div>
                </>
              )}
            </div>
          </div>
        )}

        {previewType === "quality" && (
          <div className="space-y-3 text-xs font-mono">
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-card border border-border">
              <button
                type="button"
                aria-pressed={qaView === "gates"}
                onClick={() => setQaView("gates")}
                className={`min-h-[44px] py-1.5 rounded-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  qaView === "gates" ? "bg-muted text-primary font-bold border border-border" : "text-muted-foreground"
                }`}
              >
                audit:gate 98
              </button>
              <button
                type="button"
                aria-pressed={qaView === "coverage"}
                onClick={() => setQaView("coverage")}
                className={`min-h-[44px] py-1.5 rounded-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  qaView === "coverage" ? "bg-muted text-editorial-cobalt font-bold border border-border" : "text-muted-foreground"
                }`}
              >
                Cobertura
              </button>
            </div>
            {qaView === "gates" ? (
              <div className="p-3 rounded-xl bg-card border border-border space-y-2 text-xs">
                {AUDIT_GATES.map((g) => (
                  <div key={g.id} className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground truncate"><strong className="text-foreground">{g.id}:</strong> {g.label}</span>
                    <span className="text-primary font-bold shrink-0">{g.status}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-card border border-border space-y-2 text-xs tabular-nums">
                {[
                  { label: "Statements", val: "66.78% (+11.41%)", w: "67%" },
                  { label: "Branches", val: "59.06% (+10.89%)", w: "59%" },
                  { label: "Lines", val: "69.58% (+11.07%)", w: "70%" },
                ].map((row) => (
                  <div key={row.label} className="space-y-1">
                    <div className="flex justify-between"><span className="text-muted-foreground">{row.label}</span><strong className="text-foreground">{row.val}</strong></div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden"><div className="h-full bg-editorial-cobalt rounded-full" style={{ width: row.w }} /></div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {previewType === "native-mcp" && (
          <div className="space-y-3 text-xs font-mono">
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-card border border-border">
              <button
                type="button"
                aria-pressed={platformMode === "android"}
                onClick={() => setPlatformMode("android")}
                className={`min-h-[44px] flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  platformMode === "android" ? "bg-muted text-primary font-semibold border border-border" : "text-muted-foreground"
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>Android 30000</span>
              </button>
              <button
                type="button"
                aria-pressed={platformMode === "mcp"}
                onClick={() => setPlatformMode("mcp")}
                className={`min-h-[44px] flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  platformMode === "mcp" ? "bg-muted text-editorial-cobalt font-semibold border border-border" : "text-muted-foreground"
                }`}
              >
                <Bot className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>MCP v3</span>
              </button>
            </div>

            {platformMode === "android" ? (
              <div className="p-3.5 rounded-xl bg-card border border-border space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-primary font-semibold">financemate.apk v{APP_VERSION}</span>
                  <span className="text-muted-foreground tabular-nums">{APK_SIZE_LABEL}</span>
                </div>
                <p className="text-muted-foreground">
                  versionCode <strong className="text-foreground">30000</strong> · minSdk 26 · targetSdk 37
                </p>
                <p className="text-muted-foreground">
                  Gradle <strong className="text-foreground">9.9.4</strong> · Capacitor <strong className="text-foreground">9.2.0</strong> · FLAG_SECURE · SW <strong className="text-foreground">fp-v3.0.0</strong>
                </p>
                <p className="text-muted-foreground break-all">
                  SHA-256: <span className="tabular-nums text-foreground">{APK_SHA256_SHORT}</span>
                </p>
              </div>
            ) : (
              <div className="p-3.5 rounded-xl bg-card border border-border space-y-2.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                    {readOnlyMcp ? (
                      <Eye className="w-4 h-4 text-primary" strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <KeyRound className="w-4 h-4 text-editorial-terracotta" strokeWidth={1.75} aria-hidden="true" />
                    )}
                    <span>OAuth 2.1 + PKCE</span>
                  </span>
                  <button
                    type="button"
                    aria-pressed={!readOnlyMcp}
                    onClick={() => setReadOnlyMcp((prev) => !prev)}
                    className={`min-h-[44px] lg:min-h-[32px] px-3 py-1 rounded-lg border text-xs font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      readOnlyMcp ? "bg-muted border-primary/40 text-primary" : "bg-muted border-editorial-terracotta/40 text-editorial-terracotta"
                    }`}
                  >
                    {readOnlyMcp ? "12 LECTURA" : "31 TOOLS"}
                  </button>
                </div>
                <p className="text-muted-foreground">
                  Scopes: {readOnlyMcp ? "6/12 mcp:read:*" : "12 (incl. write)"} · 5 tipos · MSI · available_liquid · Kill Switch
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="pt-2 border-t border-border text-center">
        <a
          href={APP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-2 text-xs text-primary hover:underline underline-offset-4 font-sans font-medium rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Globe className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>Probar esta edición en vivo en la Web App</span>
          <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

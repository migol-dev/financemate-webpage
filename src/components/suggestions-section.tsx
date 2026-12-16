"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Loader2, CheckCircle2, Lightbulb, Bug, ArrowRight, Lock, Check } from "lucide-react";
import type { ReportType } from "@/lib/types";
import { APP_VERSION } from "@/lib/release";
import { EditorialHighlight, ScrollReveal } from "@/components/editorial-motion";

type ReportField = "email" | "title" | "description";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ReportForm({ type }: { type: ReportType }) {
  const [name, setName] = useState("");
  const [version, setVersion] = useState(`v${APP_VERSION}`);
  const [email, setEmail] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<ReportField, string>>>({});

  const emailRef = useRef<HTMLInputElement>(null);
  const titleRef = useRef<HTMLInputElement>(null);
  const descriptionRef = useRef<HTMLTextAreaElement>(null);

  function clearFieldError(field: ReportField) {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (errorMsg) setErrorMsg("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errors: Partial<Record<ReportField, string>> = {};
    const trimmedEmail = email.trim();
    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();

    if (trimmedEmail && (!EMAIL_RE.test(trimmedEmail) || trimmedEmail.length > 200)) {
      errors.email = "Si incluyes un correo, asegúrate de que tenga un formato válido.";
    }
    if (trimmedTitle.length < 3 || trimmedTitle.length > 120) {
      errors.title =
        type === "bug"
          ? "Resume el problema en al menos 3 caracteres."
          : "Escribe un título de al menos 3 caracteres para tu idea.";
    }
    if (trimmedDescription.length < 5 || trimmedDescription.length > 2000) {
      errors.description = "Añade algunos detalles (al menos 5 caracteres) para poder revisarlo.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus("error");
      setErrorMsg("Revisa los campos marcados antes de enviar.");
      if (errors.email) emailRef.current?.focus();
      else if (errors.title) titleRef.current?.focus();
      else if (errors.description) descriptionRef.current?.focus();
      return;
    }

    setFieldErrors({});
    setErrorMsg("");
    setStatus("loading");
    try {
      const fullDescription = version
        ? `[Versión reportada: ${version}]\n\n${trimmedDescription}`
        : trimmedDescription;
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          name: name.trim(),
          email: trimmedEmail,
          title: trimmedTitle,
          description: fullDescription,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(
          data.error ?? "No se pudo enviar el mensaje. Revisa tu conexión e inténtalo de nuevo."
        );
      }
      setStatus("done");
      setName("");
      setEmail("");
      setTitle("");
      setDescription("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "No se pudo enviar el mensaje. Revisa tu conexión e inténtalo de nuevo."
      );
    }
  }

  if (status === "done") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-muted/60 p-8 text-center"
      >
        <CheckCircle2 className="h-9 w-9 text-primary" aria-hidden="true" />
        <p className="font-display font-bold text-lg text-foreground">
          {type === "bug" ? "Reporte enviado" : "Idea enviada"}
        </p>
        <p className="text-sm text-muted-foreground">
          Gracias por ayudarnos a mejorar Finance Pal.
        </p>
        <button
          type="button"
          className="mt-2 min-h-[44px] px-5 py-2.5 rounded-xl text-xs font-semibold text-foreground bg-card border border-border hover:bg-muted tactile-press cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={() => setStatus("idle")}
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="report-author-name"
            className="block text-xs font-mono uppercase tracking-wider text-foreground mb-1.5 font-semibold"
          >
            Tu nombre o apodo (opcional)
          </label>
          <input
            id="report-author-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={60}
            className="fp-input"
            placeholder="Ej. Ana López"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label
            htmlFor="report-app-version"
            className="block text-xs font-mono uppercase tracking-wider text-foreground mb-1.5 font-semibold"
          >
            Versión que usas
          </label>
          <select
            id="report-app-version"
            name="version"
            className="fp-input bg-card text-foreground"
            value={version}
            onChange={(e) => setVersion(e.target.value)}
          >
            <option value={`v${APP_VERSION}`}>{`v${APP_VERSION} (Versión actual)`}</option>
            <option value="v2.3.0">v2.3.0 (Anterior)</option>
            <option value="v2.2.0">v2.2.0</option>
            <option value="v2.1.0">v2.1.0</option>
            <option value="pwa-web">Versión Web / Navegador</option>
          </select>
        </div>
      </div>
      <div>
        <label
          htmlFor="report-author-email"
          className="block text-xs font-mono uppercase tracking-wider text-foreground mb-1.5 font-semibold"
        >
          Correo de seguimiento (opcional)
        </label>
        <input
          ref={emailRef}
          id="report-author-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          maxLength={200}
          className="fp-input"
          placeholder="Si quieres que te avisemos cuando quede listo…"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            clearFieldError("email");
          }}
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={fieldErrors.email ? "report-email-error" : undefined}
        />
        {fieldErrors.email && (
          <p id="report-email-error" role="alert" className="text-xs text-editorial-terracotta mt-1.5 font-medium">
            {fieldErrors.email}
          </p>
        )}
      </div>
      <div>
        <label
          htmlFor="report-title"
          className="block text-xs font-mono uppercase tracking-wider text-foreground mb-1.5 font-semibold"
        >
          {type === "bug" ? "Resumen del problema *" : "Título de tu idea *"}
        </label>
        <input
          ref={titleRef}
          id="report-title"
          name="title"
          type="text"
          autoComplete="off"
          className="fp-input"
          placeholder={
            type === "bug"
              ? "Ej. No pude abrir un reporte en mi celular"
              : "Ej. Añadir recordatorios de pago cada quincena"
          }
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            clearFieldError("title");
          }}
          minLength={3}
          maxLength={120}
          aria-invalid={Boolean(fieldErrors.title)}
          aria-describedby={fieldErrors.title ? "report-title-error" : undefined}
          required
        />
        {fieldErrors.title && (
          <p id="report-title-error" role="alert" className="text-xs text-editorial-terracotta mt-1.5 font-medium">
            {fieldErrors.title}
          </p>
        )}
      </div>
      <div>
        <label
          htmlFor="report-description"
          className="block text-xs font-mono uppercase tracking-wider text-foreground mb-1.5 font-semibold"
        >
          Cuéntanos los detalles *
        </label>
        <textarea
          ref={descriptionRef}
          id="report-description"
          name="description"
          autoComplete="off"
          className="fp-input resize-none"
          rows={4}
          placeholder={
            type === "bug"
              ? "Cuéntanos qué estabas haciendo, qué pasó y en qué teléfono o navegador ocurrió…"
              : "Cuéntanos cómo te gustaría que funcionara y para qué te ayudaría…"
          }
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            clearFieldError("description");
          }}
          minLength={5}
          maxLength={2000}
          aria-invalid={Boolean(fieldErrors.description)}
          aria-describedby={fieldErrors.description ? "report-description-error" : undefined}
          required
        />
        {fieldErrors.description && (
          <p id="report-description-error" role="alert" className="text-xs text-editorial-terracotta mt-1.5 font-medium">
            {fieldErrors.description}
          </p>
        )}
      </div>
      {errorMsg && (
        <p role="alert" aria-live="polite" className="text-xs font-medium text-editorial-terracotta">
          {errorMsg}
        </p>
      )}
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full sm:w-auto min-h-[44px] btn-primary ps-6 pe-5 justify-center disabled:opacity-60 disabled:cursor-not-allowed group"
      >
        {status === "loading" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        <span>{type === "bug" ? "Enviar reporte" : "Enviar idea"}</span>
        <ArrowRight
          aria-hidden="true"
          className="w-4 h-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
          strokeWidth={2}
        />
      </button>

      <p className="text-xs text-muted-foreground mt-2 flex items-start gap-1.5 leading-relaxed">
        <Lock className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />
        <span>
          Al enviar este formulario aceptas que usemos tu mensaje únicamente para mejorar la app conforme a nuestra{" "}
          <Link
            href="/privacidad"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline underline-offset-2 hover:text-primary transition-colors font-medium rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Política de Privacidad
          </Link>
          . Nunca compartimos tus datos con terceros.
        </span>
      </p>
    </form>
  );
}

export function SuggestionsSection() {
  const [tab, setTab] = useState<ReportType>("suggestion");
  const suggestionTabRef = useRef<HTMLButtonElement>(null);
  const bugTabRef = useRef<HTMLButtonElement>(null);

  function switchTab(next: ReportType) {
    setTab(next);
    if (next === "suggestion") suggestionTabRef.current?.focus();
    else bugTabRef.current?.focus();
  }

  return (
    <section id="soporte" className="fp-cv-section scroll-mt-20 py-12 sm:py-16 lg:py-24 border-b border-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Columna de Contexto (5 Columnas) */}
          <ScrollReveal className="lg:col-span-5 space-y-5">
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-primary font-semibold">
              05 / TU OPINIÓN IMPORTA
            </span>
            <h2 className="font-display-v2 font-bold text-fluid-h2 text-foreground text-balance">
              ¿Tienes una idea o{" "}
              <EditorialHighlight className="italic font-semibold text-primary">
                encontraste un problema
              </EditorialHighlight>
              ?
            </h2>
            <p className="text-muted-foreground editorial-text-hover text-sm sm:text-base leading-relaxed max-w-[58ch] text-pretty">
              ¿Algo no funcionó como esperabas en la versión v{APP_VERSION} o te gustaría ver una
              nueva función? Cada mensaje llega directo al creador de Finance Pal.
            </p>

            <div className="pt-4 border-t border-border divide-y divide-border text-xs font-mono">
              <div className="py-3 flex items-center gap-2 text-foreground">
                <Check className="w-3.5 h-3.5 text-primary shrink-0" strokeWidth={2.2} aria-hidden="true" />
                <span>Leemos todas tus ideas y reportes cada semana</span>
              </div>
              <div className="py-3 flex items-center gap-2 text-foreground">
                <Check className="w-3.5 h-3.5 text-primary shrink-0" strokeWidth={2.2} aria-hidden="true" />
                <span>Las mejoras más pedidas llegan en nuevas versiones</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Columna de Formulario (7 Columnas) */}
          <ScrollReveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-2xl bg-card p-6 sm:p-10 border border-border editorial-surface">
              <div
                role="tablist"
                aria-label="Tipo de envío"
                className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-1.5 p-1.5 rounded-xl bg-muted border border-border mb-8"
              >
                <button
                  ref={suggestionTabRef}
                  id="tab-report-suggestion"
                  type="button"
                  role="tab"
                  aria-selected={tab === "suggestion"}
                  aria-controls="report-form-panel"
                  tabIndex={tab === "suggestion" ? 0 : -1}
                  onClick={() => setTab("suggestion")}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowRight" || e.key === "ArrowLeft" || e.key === "ArrowDown" || e.key === "ArrowUp") {
                      e.preventDefault();
                      switchTab("bug");
                    }
                  }}
                  className={`min-h-[44px] py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold tactile-press cursor-pointer flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    tab === "suggestion"
                      ? "bg-card text-foreground border border-border shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Lightbulb
                    aria-hidden="true"
                    className={`w-4 h-4 ${tab === "suggestion" ? "text-editorial-amber" : ""}`}
                    strokeWidth={tab === "suggestion" ? 2 : 1.75}
                  />
                  <span>Proponer una idea</span>
                </button>
                <button
                  ref={bugTabRef}
                  id="tab-report-bug"
                  type="button"
                  role="tab"
                  aria-selected={tab === "bug"}
                  aria-controls="report-form-panel"
                  tabIndex={tab === "bug" ? 0 : -1}
                  onClick={() => setTab("bug")}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowRight" || e.key === "ArrowLeft" || e.key === "ArrowDown" || e.key === "ArrowUp") {
                      e.preventDefault();
                      switchTab("suggestion");
                    }
                  }}
                  className={`min-h-[44px] py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold tactile-press cursor-pointer flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    tab === "bug"
                      ? "bg-card text-foreground border border-border shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Bug
                    aria-hidden="true"
                    className={`w-4 h-4 ${tab === "bug" ? "text-editorial-terracotta" : ""}`}
                    strokeWidth={tab === "bug" ? 2 : 1.75}
                  />
                  <span>Reportar un problema</span>
                </button>
              </div>

              <div
                id="report-form-panel"
                role="tabpanel"
                aria-labelledby={tab === "suggestion" ? "tab-report-suggestion" : "tab-report-bug"}
              >
                <ReportForm key={tab} type={tab} />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

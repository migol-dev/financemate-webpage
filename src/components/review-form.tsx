"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Star, Loader2, CheckCircle2, Lock, Send } from "lucide-react";
import { useDownloadTracking } from "@/hooks/use-download-tracking";

type ReviewField = "name" | "email" | "comment" | "acceptedTerms";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ReviewForm({ onSubmitted }: { onSubmitted?: () => void }) {
  const { hasDownloaded } = useDownloadTracking();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<ReviewField, string>>>({});

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const commentRef = useRef<HTMLTextAreaElement>(null);
  const termsRef = useRef<HTMLInputElement>(null);
  const radioRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function clearFieldError(field: ReviewField) {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (errorMsg) setErrorMsg("");
  }

  function selectStar(nextRating: number) {
    const clamped = Math.max(1, Math.min(5, nextRating));
    setRating(clamped);
    radioRefs.current[clamped - 1]?.focus();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errors: Partial<Record<ReviewField, string>> = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedComment = comment.trim();

    if (trimmedName.length < 2 || trimmedName.length > 60) {
      errors.name = "Escribe tu nombre o alias (entre 2 y 60 caracteres).";
    }
    if (!EMAIL_RE.test(trimmedEmail) || trimmedEmail.length > 200) {
      errors.email = "Ingresa un correo electrónico válido para la verificación.";
    }
    if (trimmedComment.length < 5 || trimmedComment.length > 800) {
      errors.comment = "Cuéntanos brevemente tu experiencia (entre 5 y 800 caracteres).";
    }
    if (!acceptedTerms) {
      errors.acceptedTerms =
        "Acepta los Términos de Servicio y la Política de Privacidad para continuar.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus("error");
      setErrorMsg("Revisa los campos marcados antes de publicar tu reseña.");
      if (errors.name) nameRef.current?.focus();
      else if (errors.email) emailRef.current?.focus();
      else if (errors.comment) commentRef.current?.focus();
      else if (errors.acceptedTerms) termsRef.current?.focus();
      return;
    }

    setFieldErrors({});
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          rating,
          comment: trimmedComment,
          hasDownloaded,
          acceptedTerms,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "No se pudo enviar tu reseña.");
      }
      setStatus("done");
      setName("");
      setEmail("");
      setComment("");
      setRating(5);
      setAcceptedTerms(false);
      onSubmitted?.();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Algo salió mal.");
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
        <p className="font-display font-bold text-lg text-foreground">Reseña registrada</p>
        <p className="text-sm text-muted-foreground max-w-md">
          Gracias por compartir tu experiencia. Se publicará tras la verificación antifraude.
        </p>
        <button
          type="button"
          className="mt-2 min-h-[44px] px-5 py-2.5 rounded-xl text-xs font-semibold text-foreground bg-card border border-border hover:bg-muted tactile-press cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={() => setStatus("idle")}
        >
          Redactar otra reseña
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Star rating */}
      <div>
        <span
          id="rating-group-label"
          className="block text-xs font-mono uppercase tracking-wider text-foreground mb-2 font-semibold"
        >
          Calificación General *
        </span>
        <div
          role="radiogroup"
          aria-labelledby="rating-group-label"
          className="flex flex-wrap items-center gap-1"
        >
          {[1, 2, 3, 4, 5].map((n, index) => (
            <button
              ref={(el) => {
                radioRefs.current[index] = el;
              }}
              type="button"
              key={n}
              role="radio"
              aria-checked={rating === n}
              tabIndex={rating === n ? 0 : -1}
              onClick={() => setRating(n)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                  e.preventDefault();
                  selectStar(n + 1);
                } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
                  e.preventDefault();
                  selectStar(n - 1);
                }
              }}
              aria-label={`${n} ${n === 1 ? "estrella" : "estrellas"}`}
              className="h-11 w-11 inline-flex items-center justify-center rounded-xl hover:bg-muted tactile-press cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring shrink-0"
            >
              <Star
                aria-hidden="true"
                className={`h-6 w-6 transition-colors ${
                  n <= rating
                    ? "fill-current text-editorial-amber"
                    : "text-muted-foreground/40"
                }`}
              />
            </button>
          ))}
          <span className="text-xs font-mono-tabular text-primary font-semibold ms-2 py-1">
            {rating} / 5 estrellas
          </span>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="review-author-name"
            className="block text-xs font-mono uppercase tracking-wider text-foreground mb-1.5 font-semibold"
          >
            Nombre o Alias *
          </label>
          <input
            ref={nameRef}
            id="review-author-name"
            name="name"
            type="text"
            autoComplete="name"
            className="fp-input"
            placeholder="Ej. Andrea G."
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearFieldError("name");
            }}
            minLength={2}
            maxLength={60}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "review-name-error" : undefined}
            required
          />
          {fieldErrors.name && (
            <p id="review-name-error" role="alert" className="text-xs text-editorial-terracotta mt-1.5 font-medium">
              {fieldErrors.name}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="review-author-email"
            className="block text-xs font-mono uppercase tracking-wider text-foreground mb-1.5 font-semibold"
          >
            Correo Electrónico (Privado) *
          </label>
          <input
            ref={emailRef}
            id="review-author-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            spellCheck={false}
            className="fp-input"
            placeholder="tucorreo@ejemplo.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearFieldError("email");
            }}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "review-email-error" : undefined}
            required
          />
          {fieldErrors.email && (
            <p id="review-email-error" role="alert" className="text-xs text-editorial-terracotta mt-1.5 font-medium">
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="review-comment"
          className="block text-xs font-mono uppercase tracking-wider text-foreground mb-1.5 font-semibold"
        >
          Tu Testimonio o Reseña *
        </label>
        <textarea
          ref={commentRef}
          id="review-comment"
          name="comment"
          autoComplete="off"
          className="fp-input resize-none"
          rows={3}
          placeholder="Cuéntanos qué te gustó más (presupuestos, metas, deudas, reportes en PDF, uso sin internet)…"
          value={comment}
          onChange={(e) => {
            setComment(e.target.value);
            clearFieldError("comment");
          }}
          minLength={5}
          maxLength={800}
          aria-invalid={Boolean(fieldErrors.comment)}
          aria-describedby={fieldErrors.comment ? "review-comment-error review-privacy-note" : "review-privacy-note"}
          required
        />
        {fieldErrors.comment && (
          <p id="review-comment-error" role="alert" className="text-xs text-editorial-terracotta mt-1.5 font-medium">
            {fieldErrors.comment}
          </p>
        )}
        <p id="review-privacy-note" className="text-xs text-muted-foreground mt-1.5 flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5 text-primary shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>Tu correo solo se usa para verificación antifraude; jamás se muestra públicamente.</span>
        </p>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-start gap-2.5 rounded-xl bg-muted/60 p-3.5 border border-border">
          <div className="w-11 h-11 -m-2.5 flex items-center justify-center shrink-0">
            <input
              ref={termsRef}
              id="accepted-terms-checkbox"
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => {
                setAcceptedTerms(e.target.checked);
                clearFieldError("acceptedTerms");
              }}
              aria-invalid={Boolean(fieldErrors.acceptedTerms)}
              aria-describedby={fieldErrors.acceptedTerms ? "review-terms-error" : undefined}
              className="h-4 w-4 rounded border-border bg-card text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer accent-[hsl(var(--primary))]"
            />
          </div>
          <div className="text-xs text-muted-foreground leading-relaxed">
            <label htmlFor="accepted-terms-checkbox" className="cursor-pointer">
              He leído y acepto los términos legales aplicables y entiendo que Finance Pal es un software libre de finanzas personales y no una entidad financiera ni bancaria.{" "}
            </label>
            <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
              <Link
                href="/terminos"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline underline-offset-2 hover:text-primary transition-colors font-medium rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Términos de Servicio
              </Link>
              <span aria-hidden="true">·</span>
              <Link
                href="/privacidad"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline underline-offset-2 hover:text-primary transition-colors font-medium rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Política de Privacidad
              </Link>
            </span>
          </div>
        </div>
        {fieldErrors.acceptedTerms && (
          <p id="review-terms-error" role="alert" className="text-xs text-editorial-terracotta font-medium">
            {fieldErrors.acceptedTerms}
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
        className="w-full sm:w-auto min-h-[44px] btn-primary ps-6 pe-5 justify-center disabled:opacity-50 disabled:cursor-not-allowed group"
      >
        {status === "loading" ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send
            aria-hidden="true"
            className="w-4 h-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
            strokeWidth={2}
          />
        )}
        <span>Publicar reseña en la comunidad</span>
      </button>
    </form>
  );
}

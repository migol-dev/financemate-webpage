"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="es">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FAF8F5",
          color: "#191918",
          fontFamily: "system-ui, -apple-system, sans-serif",
          padding: "2rem 1rem",
        }}
      >
        <main
          id="main-content"
          tabIndex={-1}
          style={{ maxWidth: "36rem", width: "100%" }}
        >
          <p
            style={{
              fontSize: "0.75rem",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#C86446",
              marginBottom: "0.75rem",
            }}
          >
            ERROR CRÍTICO · FINANCE PAL
          </p>
          <h1
            style={{
              fontSize: "2rem",
              lineHeight: 1.15,
              margin: "0 0 1rem",
              fontWeight: 700,
            }}
          >
            Ocurrió un problema inesperado
          </h1>
          <p
            style={{
              fontSize: "1rem",
              lineHeight: 1.6,
              color: "#45423D",
              margin: "0 0 1.75rem",
            }}
          >
            Algo falló al mostrar la página. Puedes intentar recargar esta vista o volver al inicio.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            <button
              type="button"
              onClick={() => reset()}
              style={{
                minHeight: "44px",
                padding: "0.65rem 1.25rem",
                borderRadius: "0.75rem",
                border: "none",
                backgroundColor: "#1F7A5A",
                color: "#FAF8F5",
                fontWeight: 600,
                fontSize: "0.875rem",
                cursor: "pointer",
              }}
            >
              Intentar de nuevo
            </button>
            <button
              type="button"
              onClick={() => {
                window.location.assign("/");
              }}
              style={{
                minHeight: "44px",
                padding: "0.65rem 1.25rem",
                borderRadius: "0.75rem",
                border: "1px solid #E4E0D8",
                backgroundColor: "#FFFFFF",
                color: "#191918",
                fontWeight: 600,
                fontSize: "0.875rem",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              Volver al inicio
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}

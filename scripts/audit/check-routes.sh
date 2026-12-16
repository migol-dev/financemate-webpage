#!/usr/bin/env bash
set -uo pipefail

BASE_URL="${1:-http://localhost:3000}"
BASE_URL="${BASE_URL%/}"

PASS_COUNT=0
FAIL_COUNT=0

print_row() {
  local kind="$1"
  local target="$2"
  local expected="$3"
  local actual="$4"
  local status="$5"
  local extra="${6:-}"
  printf "%-10s | %-48s | %-8s | %-8s | %-6s %s\n" "$kind" "$target" "$expected" "$actual" "$status" "$extra"
}

check_internal() {
  local path="$1"
  local expected_code="$2"
  local expected_loc="${3:-}"
  local url="${BASE_URL}${path}"

  local out code location
  out=$(curl -s -o /dev/null -D - --max-time 10 "$url" || true)
  code=$(printf "%s" "$out" | awk 'toupper($1) ~ /^HTTP\// { c=$2 } END { print c+0 }')
  location=$(printf "%s" "$out" | awk 'tolower($1) == "location:" { print $2 }' | tr -d '\r' | tail -n 1)

  if [ "$code" = "$expected_code" ]; then
    if [ -n "$expected_loc" ] && [ "$location" != "$expected_loc" ]; then
      FAIL_COUNT=$((FAIL_COUNT + 1))
      print_row "REDIRECT" "$path" "$expected_code" "$code" "FAIL" "(location=$location expected=$expected_loc)"
    else
      PASS_COUNT=$((PASS_COUNT + 1))
      print_row "INTERNAL" "$path" "$expected_code" "$code" "PASS" "${location:+-> $location}"
    fi
  else
    FAIL_COUNT=$((FAIL_COUNT + 1))
    print_row "INTERNAL" "$path" "$expected_code" "$code" "FAIL" "${location:+-> $location}"
  fi
}

check_external() {
  local url="$1"
  local out code final_url
  out=$(curl -sIL -o /dev/null -w "%{http_code} %{url_effective}" --max-time 12 "$url" 2>/dev/null || echo "000 $url")
  code="${out%% *}"
  final_url="${out#* }"
  if [ "$code" -ge 200 ] && [ "$code" -lt 400 ]; then
    PASS_COUNT=$((PASS_COUNT + 1))
    print_row "EXTERNAL" "$url" "2xx/3xx" "$code" "PASS" "-> $final_url"
  else
    FAIL_COUNT=$((FAIL_COUNT + 1))
    print_row "EXTERNAL" "$url" "2xx/3xx" "$code" "FAIL" "-> $final_url"
  fi
}

echo "Finance Pal Official Web — HTTP Route & External Link Check"
echo "Base URL: $BASE_URL"
echo "------------------------------------------------------------------------------------------------------------"
printf "%-10s | %-48s | %-8s | %-8s | %-6s %s\n" "TYPE" "TARGET" "EXPECT" "ACTUAL" "RESULT" "NOTES"
echo "------------------------------------------------------------------------------------------------------------"

PUBLIC_ROUTES=(
  "/"
  "/funciones"
  "/funciones/control-de-gastos"
  "/funciones/presupuesto-personal"
  "/funciones/metas-de-ahorro"
  "/funciones/control-de-deudas"
  "/funciones/privacidad-y-cifrado"
  "/blog"
  "/blog/como-ahorrar-dinero"
  "/blog/como-hacer-un-presupuesto-personal"
  "/blog/fondo-de-emergencia"
  "/blog/mejores-apps-de-finanzas-personales"
  "/blog/metodo-bola-de-nieve-vs-avalancha"
  "/blog/regla-50-30-20"
  "/descargar"
  "/autor/migol-dev"
  "/terminos"
  "/privacidad"
  "/cookies"
  "/aviso-legal"
  "/sitemap.xml"
  "/robots.txt"
  "/manifest.webmanifest"
)

for route in "${PUBLIC_ROUTES[@]}"; do
  check_internal "$route" "200"
done

check_internal "/funciones/presupuesto-y-metas" "308" "/funciones/presupuesto-personal"
check_internal "/funciones/prestamos-y-deudas" "308" "/funciones/control-de-deudas"
check_internal "/ruta-inexistente-auditoria" "404"

# Check sitemap URLs against local base
echo "------------------------------------------------------------------------------------------------------------"
echo "Checking sitemap.xml paths against $BASE_URL ..."
SITEMAP_PATHS=$(curl -s --max-time 10 "${BASE_URL}/sitemap.xml" | grep -oE '<loc>[^<]+</loc>' | sed -E 's#<loc>https?://[^/<]+##; s#</loc>##' || true)
for sp in $SITEMAP_PATHS; do
  [ -z "$sp" ] && sp="/"
  check_internal "$sp" "200"
done

echo "------------------------------------------------------------------------------------------------------------"
echo "Checking external URLs..."
EXTERNAL_URLS=(
  "https://github.com/migol-dev/finance-pal"
  "https://github.com/migol-dev/finance-pal/releases/download/v2.4.0/financemate.apk"
  "https://github.com/migol-dev/finance-pal/blob/main/SECURITY.md"
  "https://financepal-web.vercel.app"
  "https://github.com/migol-dev"
)
for ext in "${EXTERNAL_URLS[@]}"; do
  check_external "$ext"
done

echo "------------------------------------------------------------------------------------------------------------"
echo "SUMMARY: PASS=$PASS_COUNT FAIL=$FAIL_COUNT"
if [ "$FAIL_COUNT" -gt 0 ]; then
  exit 1
fi
exit 0

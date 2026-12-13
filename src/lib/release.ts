/**
 * Fuente única de verdad para la versión pública vigente de Finance Pal.
 * Sincronizado con GitHub Releases (migol-dev/finance-pal).
 */
export const APP_VERSION = "2.4.0";
export const APP_SHORT_VERSION = "v2.4";
export const RELEASE_DATE = "2026-12-13";
export const RELEASE_PUBLISHED_AT = "2026-12-13T06:51:29.000Z";
export const APK_SIZE_BYTES = 2462775;
export const APK_SIZE_LABEL = "2.3 MB";
export const APK_SHA256 =
  "52a76582e396d10091285d761a4ac5647bb30805e36f472dbc1fdd4ba5018cd9";
export const APK_SHA256_SHORT = `${APK_SHA256.slice(0, 8)}…${APK_SHA256.slice(-8)}`;

export const REPO_URL =
  process.env.NEXT_PUBLIC_GITHUB_REPO_URL &&
  !process.env.NEXT_PUBLIC_GITHUB_REPO_URL.includes("financemate-webpage") &&
  !process.env.NEXT_PUBLIC_GITHUB_REPO_URL.includes("finance-mate")
    ? process.env.NEXT_PUBLIC_GITHUB_REPO_URL
    : "https://github.com/migol-dev/finance-pal";

export const APK_DOWNLOAD_URL = `${REPO_URL}/releases/download/v${APP_VERSION}/financemate.apk`;
export const RELEASE_TAG_URL = `${REPO_URL}/releases/tag/v${APP_VERSION}`;
export const SECURITY_POLICY_URL = `${REPO_URL}/blob/main/SECURITY.md`;

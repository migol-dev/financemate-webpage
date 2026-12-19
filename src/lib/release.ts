/**
 * Fuente única de verdad para la versión pública vigente de Finance Pal.
 * Sincronizado con GitHub Releases (migol-dev/finance-pal).
 */
export const APP_VERSION = "3.0.0";
export const APP_SHORT_VERSION = "v3.0";
export const RELEASE_DATE = "2026-12-19";
export const RELEASE_PUBLISHED_AT = "2026-12-19T20:19:59.000Z";
export const APK_SIZE_BYTES = 2522007;
export const APK_SIZE_LABEL = "2.4 MB";
export const APK_SHA256 =
  "00469802d0cadd69e6b203eaf560a784b21c9ecea9b322f93ce356b5af5f308e";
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

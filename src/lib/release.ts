/**
 * Fuente única de verdad para la versión pública vigente de Finance Pal.
 * Sincronizado con GitHub Releases (migol-dev/finance-pal).
 */
export const APP_VERSION = "2.3.0";
export const APP_SHORT_VERSION = "v2.3";
export const RELEASE_DATE = "2026-12-04";
export const RELEASE_PUBLISHED_AT = "2026-12-04T03:36:15.000Z";
export const APK_SIZE_BYTES = 2643622;
export const APK_SIZE_LABEL = "2.5 MB";
export const APK_SHA256 =
  "6cc6cb2dda0534b1c60b6a4c2c07207b509d44f2dec4e69cb4b0b1d09c20f480";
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

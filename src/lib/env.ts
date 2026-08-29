function readPublic(name: "NEXT_PUBLIC_SITE_URL" | "NEXT_PUBLIC_PRODUCT_NAME", fallback: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    return fallback;
  }
  return value;
}

export const SITE_URL = readPublic("NEXT_PUBLIC_SITE_URL", "https://password.alexjungean.com");
export const PRODUCT_NAME = readPublic("NEXT_PUBLIC_PRODUCT_NAME", "Password Generator");
export const SITE_TITLE = `${PRODUCT_NAME} - Tool - by Alexandru Jungean`;
export const SITE_DESCRIPTION =
  "Generate a strong password in this browser and copy it. Nothing is uploaded.";

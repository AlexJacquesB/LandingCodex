export function asset(path: string) {
  return import.meta.env.BASE_URL + path.replace(/^\/+/, "");
}
export function webLink(value?: string) {
  try {
    const url = new URL(value ?? "");
    return ["https:", "http:"].includes(url.protocol) ? url.href : undefined;
  } catch {
    return undefined;
  }
}

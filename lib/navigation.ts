export function getSafeNext(value: string | null | undefined, fallback = "/compte") {
  const candidate = value ?? "";
  const isInternalPath = candidate.startsWith("/")
    && !candidate.startsWith("//")
    && !candidate.includes("\\")
    && !candidate.includes("\r")
    && !candidate.includes("\n");

  return isInternalPath ? candidate : fallback;
}

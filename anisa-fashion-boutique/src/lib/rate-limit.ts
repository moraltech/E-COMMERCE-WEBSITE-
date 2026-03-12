type Bucket = {
  count: number;
  resetAt: number;
};

const memory = new Map<string, Bucket>();

export function rateLimit(options?: { limit?: number; windowMs?: number }) {
  const limit = options?.limit ?? 60;
  const windowMs = options?.windowMs ?? 60_000;

  return (key: string) => {
    const now = Date.now();
    const existing = memory.get(key);

    if (!existing || existing.resetAt <= now) {
      memory.set(key, { count: 1, resetAt: now + windowMs });
      return { success: true, limit, remaining: limit - 1, resetAt: now + windowMs };
    }

    if (existing.count >= limit) {
      return { success: false, limit, remaining: 0, resetAt: existing.resetAt };
    }

    existing.count += 1;
    memory.set(key, existing);
    return { success: true, limit, remaining: limit - existing.count, resetAt: existing.resetAt };
  };
}

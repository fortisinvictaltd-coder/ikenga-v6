// Simple in-memory cache as we don't have Redis setup yet
const cache = new Map<string, { data: any; expiry: number }>();

export async function fetchWithCache(
  key: string,
  fetcher: () => Promise<any>,
  ttl: number = 3600 // 1 hour
) {
  const cached = cache.get(key);
  if (cached && cached.expiry > Date.now()) {
    return cached.data;
  }

  try {
    const data = await fetcher();
    cache.set(key, { data, expiry: Date.now() + ttl * 1000 });
    return data;
  } catch (error) {
    console.error(`Fetch failed for ${key}:`, error);
    throw error;
  }
}

export function mockResponse<T>(data: T, delay: number = 100): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), delay));
}

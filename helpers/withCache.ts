type CacheEntry<T> = {
	value: T;
	expiresAt: number;
};

/**
 * Кеширует результат async-функции по аргументам и времени жизни (TTL)
 */
export function withCache<TOut>(
	fn: (...args: any[]) => Promise<TOut>,
	ttlMs: number = 5 * 60 * 1000 // default: 5 минут
): (...args: any[]) => Promise<TOut> {
	const cache = new Map<string, CacheEntry<TOut>>();

	return async (...args: any[]): Promise<TOut> => {
		const key = stableStringify(args);
		const now = Date.now();

		const cached = cache.get(key);
		if (cached && cached.expiresAt > now) {
			return cached.value;
		}

		const result = await fn(...args);
		cache.set(key, {
			value: result,
			expiresAt: now + ttlMs,
		});

		return result;
	};
}

/**
 * Безопасная сериализация массива аргументов
 * (сохраняет порядок и структуру)
 */
function stableStringify(args: any[]): string {
	return JSON.stringify(args, (_, val) =>
		typeof val === 'bigint' ? val.toString() + 'n' : val
	);
}

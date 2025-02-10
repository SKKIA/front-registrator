export function formatMeasurement(value: number, unit: string): string {
	const prefixes = [
		{threshold: 1e12, prefix: "Т", divisor: 1e12}, 		// Тера (ТВт)
		{threshold: 1e9, prefix: "Г", divisor: 1e9},   		// Гига (ГВт)
		{threshold: 1e6, prefix: "М", divisor: 1e6},   		// Мега (МВт)
		{threshold: 1e3, prefix: "к", divisor: 1e3},   		// Кило (кВт)
		{threshold: 1, prefix: "", divisor: 1},						// Без приставки (Вт)
		{threshold: 1e-3, prefix: "м", divisor: 1e-3},		// Милли (мВт)
		{threshold: 1e-6, prefix: "мк", divisor: 1e-6},		// Микро (мкВт)
		{threshold: 1e-9, prefix: "н", divisor: 1e-9},		// Нано (нВт)
		{threshold: 1e-12, prefix: "п", divisor: 1e-12},	// Пико (пВт)
	];

	const selectedPrefix = prefixes.find((p) => Math.abs(value) >= p.threshold)
		|| {threshold: 1, prefix: "", divisor: 1};

	const formattedValue = Math.round((value / selectedPrefix.divisor) * 1000) / 1000;
	return `${formattedValue} ${selectedPrefix.prefix}${unit}`;
}

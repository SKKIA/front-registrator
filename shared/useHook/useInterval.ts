import {useEffect, useRef} from 'react';

function useInterval(callback: () => void, interval?: number): () => void {
	// Хук для хранения ID таймера
	const timerIdRef = useRef<NodeJS.Timeout | null>(null);

	useEffect(() => {
		if (!interval) return
		// Устанавливаем таймер с заданным интервалом
		timerIdRef.current = setInterval(callback, interval);

		// Очищаем таймер при размонтировании или изменении параметров
		return () => {
			if (timerIdRef.current) {
				clearInterval(timerIdRef.current);
			}
		};
	}, [callback, interval]);

	// Функция для остановки таймера
	return () => {
		if (timerIdRef.current) {
			clearInterval(timerIdRef.current);
			timerIdRef.current = null;
		}
	};
}

export default useInterval;

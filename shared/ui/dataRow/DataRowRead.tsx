import {Typography} from "@/shared/ui/typography";

/**
 * Компонент для отображения строки данных в режиме чтения (нередактируемый).
 *
 * @component
 * @param {Object} props - Свойства компонента.
 * @param {string} props.label - Метка/название данных (отображается перед значением).
 * @param {string} props.value - Значение данных для отображения.
 * @returns {JSX.Element} Отрендеренный компонент строки данных.
 *
 * @example
 * // Пример использования:
 * <DataRowRead
 *   label="Имя пользователя"
 *   value="John Doe"
 * />
 */
export default function DataRowRead({label, value}: { label: string, value: string }) {
	return (
		<div className="DataRow flex min-h-8 h-max items-center gap-1">
			<Typography size={'p'} bold>{label}:</Typography>
			<Typography size={'p'} style={{height:"min-content"}}>{value}</Typography>
		</div>
	)
}
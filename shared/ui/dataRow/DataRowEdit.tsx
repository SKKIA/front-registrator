import {useState} from "react";
import {Typography} from "@/shared/ui/typography";
import Image from "next/image";
import {TextInput} from "@/shared/ui/input";
import SimpleLoader from "@/shared/ui/loader/Simple";

/**
 * Редактируемая строка данных с возможностью переключения между режимами просмотра и редактирования.
 *
 * @component
 * @param {Object} props - Свойства компонента.
 * @param {string} props.label - Метка/название данных (отображается перед значением).
 * @param {string} props.value - Текущее значение данных.
 * @param {(value: string) => Promise<void>} props.setNewValueCallback - Асинхронная функция для сохранения нового значения.
 * @returns {JSX.Element} Отрендеренный компонент строки данных с возможностью редактирования.
 *
 * @example
 * // Пример использования:
 * <DataRowEdit
 *   label="Email"
 *   value="user@example.com"
 *   setNewValueCallback={async (newValue) => {
 *     await updateUserEmail(newValue);
 *   }}
 * />
 */
export default function DataRowEdit({label, value, setNewValueCallback}: {
	label: string,
	value: string,
	setNewValueCallback: (value: string) => Promise<void>
}) {
	const [status, setStatus] = useState<"edit" | "read" | "loading">("read");
	const [newValue, setNewValue] = useState("");

	/**
	 * Сохраняет новое значение через callback и переключает в режим чтения.
	 * @async
	 */
	const saveClick = async () => {
		setStatus("loading");
		await setNewValueCallback(newValue)
		setStatus("read");
	}


	if (status == "read") {
		return (
			<div className="DataRow flex min-h-8 h-max items-center gap-1">
				<Typography size={'p'} bold>{label}:</Typography>
				<Typography size={'p'} style={{height:"min-content"}}>{value}</Typography>
				<Image className="cursor-pointer" src={"/icons/PencilSquare.svg"} alt={"toEdit"}
							 width={20} height={20} onClick={() => setStatus("edit")}
				/>
			</div>
		)
	}
	if (status == "edit") {
		return (
			<div className="DataRow flex h-8 items-center gap-1">
				<Typography size={'p'} bold>{label}:</Typography>
				<TextInput className="w-[200px]" onChange={e => setNewValue(e.target.value)} placeholder={value}/>
				<Image className="cursor-pointer" src={"/icons/CheckSquare.svg"} alt={"toRead"}
							 width={20} height={20}
							 onClick={saveClick}
				/>
			</div>
		)
	}
	return (
		<div className="DataRow flex h-8 items-center gap-1">
			<Typography size={'p'} bold>{label}:</Typography>
			<TextInput className="w-[150px]" onChange={e => setNewValue(e.target.value)} placeholder={value}/>
			<SimpleLoader width={20} height={20}/>
		</div>
	)
}
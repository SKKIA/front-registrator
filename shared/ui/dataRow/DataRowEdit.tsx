import {useState} from "react";
import {Typography} from "@/shared/ui/typography";
import Image from "next/image";
import {TextInput} from "@/shared/ui/input";
import SimpleLoader from "@/shared/ui/loader/Simple";

export default function DataRowEdit({label, value, setNewValueCallback}: {
	label: string,
	value: string,
	setNewValueCallback: (value: string) => Promise<void>
}) {
	const [status, setStatus] = useState<"edit" | "read" | "loading">("read");
	const [newValue, setNewValue] = useState("");

	const saveClick = async () => {
		setStatus("loading");
		await setNewValueCallback(newValue)
		setStatus("read");
	}


	if (status == "read") {
		return (
			<div className="DataRow flex h-8 items-center gap-1">
				<Typography size={'p'} bold>{label}:</Typography>
				<Typography size={'p'}>{value}</Typography>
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
				<TextInput className="w-[150px]" onChange={e => setNewValue(e.target.value)} placeholder={value}/>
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
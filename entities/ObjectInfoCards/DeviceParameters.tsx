import {Typography} from "@/shared/ui/typography";
import {IObject, IObjectKeyToRussianLabel} from "@/types/registrator/Object";
import {RegistratorStateToString} from "@/types/registrator/state";
import {useState} from "react";
import Image from "next/image"
import {TextInput} from "@/shared/ui/input";
import SimpleLoader from "@/shared/ui/loader/Simple";

export function DataRowRead({label, value}: { label: string, value: string }) {
	return (
		<div className="DataRow flex h-8 items-center gap-1">
			<Typography size={'p'} bold>{label}:</Typography>
			<Typography size={'p'}>{value}</Typography>
		</div>
	)
}

function DataRowEdit({label, value, setNewValueCallback}: {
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

const HeaderStyle = {marginTop: "8px"}

export function DeviceParameters({object, setObject}: {
	object: IObject,
	setObject: (object: IObject) => Promise<void>
}) {

	async function updateParameters(label: keyof IObject, value: any) {
		const newObject: any = {};
		Object.assign(newObject, object);
		newObject[label] = value;
		await setObject(newObject);
	}

	return (
		<div className="DeviceParameters flex flex-col gap-2">

			<Typography size={"h3"} style={HeaderStyle}>Основное</Typography>
			<DataRowRead label={IObjectKeyToRussianLabel.id} value={object.id}/>
			<DataRowEdit
				label={IObjectKeyToRussianLabel.name}
				value={object.name}
				setNewValueCallback={v => updateParameters("name", v)}/>
			<DataRowRead
				label={IObjectKeyToRussianLabel.type}
				value={object.type}/>

			<Typography size={"h3"} style={HeaderStyle}>Состояние</Typography>
			<DataRowRead
				label={IObjectKeyToRussianLabel.state}
				value={RegistratorStateToString(object.state)}/>
			<DataRowRead
				label={IObjectKeyToRussianLabel.memoryState}
				value={object.memoryState}/>

			<Typography size={"h3"} style={HeaderStyle}>Дополнительное</Typography>
			<DataRowEdit
				label={IObjectKeyToRussianLabel.comment}
				value={object.comment}
				setNewValueCallback={v => updateParameters("comment", v)}/>
			<DataRowEdit
				label={IObjectKeyToRussianLabel.address}
				value={object.address}
				setNewValueCallback={v => updateParameters("address", v)}/>
			<DataRowEdit
				label={IObjectKeyToRussianLabel.periodCollectDate}
				value={object.periodCollectDate.toString()}
				setNewValueCallback={v => updateParameters("periodCollectDate", parseInt(v))}/>
			<DataRowEdit
				label={IObjectKeyToRussianLabel.ratio}
				value={object.ratio.toString()}
				setNewValueCallback={v => updateParameters("ratio", parseInt(v))}/>

			<Typography size={"h3"} style={HeaderStyle}>Настройка графика</Typography>
			<DataRowEdit
				label={IObjectKeyToRussianLabel.measurementUnit}
				value={object.measurementUnit}
				setNewValueCallback={v => updateParameters("measurementUnit", v)}/>
			<DataRowEdit
				label={IObjectKeyToRussianLabel.graphUpdateFrequency}
				value={object.graphUpdateFrequency.toString()}
				setNewValueCallback={v => updateParameters("graphUpdateFrequency", parseInt(v))}/>
		</div>
	)
}
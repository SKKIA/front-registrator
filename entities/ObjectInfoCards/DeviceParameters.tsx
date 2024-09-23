import {Typography} from "@/shared/ui/typography";
import {IObject, IObjectKeyToRussianLabel} from "@/types/registrator/Object";
import {RegistratorStateToString} from "@/types/registrator/state";
import {useState} from "react";
import Image from "next/image"
import {TextInput} from "@/shared/ui/input";

function DataRowRead({label, value}: { label: string, value: string }) {
	return (
		<div className="DataRow flex h-8 items-center gap-1">
			<Typography size={'p'} bold>{label}:</Typography>
			<Typography size={'p'}>{value}</Typography>
		</div>
	)
}

function DataRowEdit({label, value, setNewValue}: {
	label: string,
	value: string,
	setNewValue: (value: string) => void
}) {
	const [isEdit, setIsEdit] = useState(false);
	const [newValue, setNewtValue] = useState("");

	return (
		<div className="DataRow flex h-8 items-center gap-1">
			<Typography size={'p'} bold>{label}:</Typography>

			{isEdit ?
				<>
					<TextInput className="w-[150px]" onChange={e => setNewtValue(e.target.value)} placeholder={value}/>
					<Image className="cursor-pointer" src={"/icons/CheckSquare.svg"} alt={"toRead"}
								 width={20} height={20}
								 onClick={() => {
									 setIsEdit(false);
									 setNewValue(newValue)
								 }}
					/>
				</>
				:
				<>
					<Typography size={'p'}>{value}</Typography>
					<Image className="cursor-pointer" src={"/icons/PencilSquare.svg"} alt={"toEdit"}
								 width={20} height={20} onClick={() => setIsEdit(true)}
					/>
				</>
			}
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
		await setObject(newObject);//todo load
	}

	return (
		<div className="DeviceParameters flex flex-col gap-2">

			<Typography size={"h4"} style={HeaderStyle}>Основное</Typography>
			<DataRowRead label={IObjectKeyToRussianLabel.id} value={object.id}/>
			<DataRowEdit
				label={IObjectKeyToRussianLabel.name}
				value={object.name}
				setNewValue={v => updateParameters("name", v)}/>
			<DataRowEdit
				label={IObjectKeyToRussianLabel.type}
				value={object.type}
				setNewValue={v => updateParameters("type", v)}/>
			<DataRowRead
				label={IObjectKeyToRussianLabel.state}
				value={RegistratorStateToString(object.state)}/>

			<Typography size={"h4"} style={HeaderStyle}>Дополнительное</Typography>
			<DataRowRead
				label={IObjectKeyToRussianLabel.memoryResource}
				value={object.memoryResource}/>
			<DataRowEdit
				label={IObjectKeyToRussianLabel.periodCollectDate}
				value={object.periodCollectDate.toString()}
				setNewValue={v => updateParameters("periodCollectDate", parseInt(v))}/>
			<DataRowEdit
				label={IObjectKeyToRussianLabel.ratio}
				value={object.ratio.toString()}
				setNewValue={v => updateParameters("ratio", parseInt(v))}/>

			<Typography size={"h4"} style={HeaderStyle}>Настройка графика</Typography>
			<DataRowEdit
				label={IObjectKeyToRussianLabel.measurementUnit}
				value={object.measurementUnit}
				setNewValue={v => updateParameters("measurementUnit", v)}/>
			<DataRowEdit
				label={IObjectKeyToRussianLabel.graphUpdateFrequency}
				value={object.graphUpdateFrequency.toString()}
				setNewValue={v => updateParameters("graphUpdateFrequency", parseInt(v))}/>
		</div>
	)
}
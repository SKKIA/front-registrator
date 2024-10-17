'use client'
import {ParamRow} from "@/shared/ui/form/Simple";
import {TextInput} from "@/shared/ui/input";
import {CButton} from "@/shared/ui/button";
import {ObjectStateFormSubmit} from "@/entities/ObjectStateForm/ObjectStateFormSubmit";
import {useState} from "react";

export function ObjectStateForm({state}: { state: string }) {
	const [newState, setNewState] = useState("");
	return (
		<div className="max-w-[600px] flex justify-center align-middle pt-12">
			<form className={"w-max flex flex-col gap-3"}>
				<ParamRow label={"Текущее состояние"}>
					<p className={"sm:w-[300px] mt-3 text-right"}>{state}</p>
				</ParamRow>
				<ParamRow label={"Укажите состояние"}>
					<TextInput
						required={true}
						className={"sm:w-[300px]"}
						placeholder={"Пример: С нарушениями"}
						onChange={e => setNewState(e.target.value)}
					/>
				</ParamRow>
				<CButton
					type="submit" size="sm" className="w-full sm:w-[300px] ml-auto mr-3 sm:mr-0 mt-3"
					onClick={() => {
						ObjectStateFormSubmit(newState)
					}}
				>
					Сохранить
				</CButton>
			</form>
		</div>
	);
}
import Image from "next/image";
import React from "react";

export const SortButton = ({onChange, value}: {//todo on hover and other file
	onChange: (value: "ascending" | "descending" | undefined) => void,
	value: "ascending" | "descending" | undefined
}) => {
	if (value == "ascending") {
		return <Image alt={"Сортировать"} src={"/icons/sort/up.svg"} height={24} width={24}
									onClick={() => onChange("descending")}/>
	}
	if (value == "descending") {
		return <Image alt={"Сортировать"} src={"/icons/sort/down.svg"} height={24} width={24}
									onClick={() => onChange(undefined)}/>
	}
	return <Image alt={"Сортировать"} src={"/icons/sort/upAndDown.svg"} height={24} width={24}
								onClick={() => onChange("ascending")}/>
}
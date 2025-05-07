import Image from "next/image";
import React from "react";
import cn from "classnames";

export const SortButton = ({onChange, value}: {
	onChange: (value: "ascending" | "descending" | undefined) => void,
	value: "ascending" | "descending" | undefined
}) => {

	const className =  cn("cursor-pointer hover:shadow")

	if (value == "ascending") {
		return <Image alt={"Сортировать"} src={"/icons/sort/up.svg"} height={24} width={24} className={className}
									onClick={() => onChange("descending")}/>
	}
	if (value == "descending") {
		return <Image alt={"Сортировать"} src={"/icons/sort/down.svg"} height={24} width={24} className={className}
									onClick={() => onChange(undefined)}/>
	}
	return <Image alt={"Сортировать"} src={"/icons/sort/upAndDown.svg"} height={24} width={24} className={className}
								onClick={() => onChange("ascending")}/>
}
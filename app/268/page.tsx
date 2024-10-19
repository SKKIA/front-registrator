'use client'

import {ObjectStateForm} from "@/entities/ObjectStateForm/ObjectStateForm";

export default function Home() {
	return <ObjectStateForm state={"Тестовое состояние"} ObjectStateFormSubmit={console.log} />
}

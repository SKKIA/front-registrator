'use client'


import {objectsStore} from "@/stores";
import {useEffect} from "react";
import {observer} from "mobx-react-lite";
import {Typography} from "@/shared/ui/typography";
import {SimpleObjectInfo} from "@/entities/ObjectInfoCards";

function Home() {

	useEffect(() => {
		objectsStore.loadObjects().then(() => {
			objectsStore.objects.forEach(o => objectsStore.loadObject(o.id))
		})
	}, [])

	return (
		<div>
			<button onClick={() => console.log(objectsStore.objects)}>В консоль</button>
			{objectsStore.objects.map(e => {
				return (
					<div key={e.id}>
						<Typography size={"h1"}>{e.id}</Typography>
						{
							e.data &&
                <SimpleObjectInfo object={e.data}/>
						}
					</div>
				)
			})}
		</div>
	)
}

export default observer(Home)
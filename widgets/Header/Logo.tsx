import Image from "next/image";
import {Typography} from "@/shared/ui/typography";

export default function Logo() {
	return (
		<div className={"inline-flex items-center gap-2.5"}>
			<Image src={"/icons/microchip.svg"} alt={"microchip"} width={43} height={43}/>
			<Typography size={"h5"}>Регистратор</Typography>
		</div>
	)
}

export function LogoAdmin() {
	return (
		<div className={"inline-flex items-center gap-2.5"}>
			<Image src={"/icons/microchip-admin.svg"} alt={"microchip"} width={43} height={43}/>
			<Typography size={"h5"}>Регистратор - admin</Typography>
		</div>
	)
}
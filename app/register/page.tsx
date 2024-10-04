import RegisterWidget from "@/widgets/Auth/RegisterWidget";
import Image from "next/image";

export default function Page() {
	return <main className="flex row justify-center sm:justify-around w-full">
		<div className="flex justify-center items-center sm:mx-10">
			<RegisterWidget/>
		</div>
		<div className={'image invisible w-0 sm:visible sm:m-[50px] sm:w-auto'}>
			<Image src="/login-reg-image.svg" alt="image placeholder" width={800} height={5000}/>
		</div>
	</main>
}
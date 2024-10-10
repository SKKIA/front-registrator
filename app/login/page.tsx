import Image from "next/image";
import LoginWidget from "@/widgets/Auth/LoginWidget";

export default function Page() {
	return <main className="flex row justify-center sm:justify-around w-full">
		<div className="flex justify-center items-center sm:mx-10">
			<LoginWidget />
		</div>
		<div className={'image invisible w-0 sm:visible sm:w-auto'}>
			<Image src="/login-reg-image.svg" alt="image placeholder" width={1000} height={5000}/>
		</div>
	</main>
}
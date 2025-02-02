import Image from 'next/image'
import {CButton} from "@/shared/ui/button";
import Link from "next/link";
import {REGISTRATION_SITE} from "@/config/links";
import {Roboto} from "next/font/google";
import dynamic from "next/dynamic";

const roboto = Roboto({weight: "400", subsets: ['latin'], display: 'swap'});
const blueColor = "#5277F7";
const grayColor = "#F0F0F0";
const DarkGrayTextColor = "#414042";

const StartButton = () =>
	<Link href={REGISTRATION_SITE}>
		<CButton className={"w-[222px] xl:w-[268px]"} size="sm" variant="link"
						 style={{color: blueColor, borderColor: blueColor}}>
			Начать
		</CButton>
	</Link>

const SimpleBagelChart = dynamic(() => import("./feature/SimpleBagelChart"), {ssr: false});

export default function Home() {

	return (
		<main className={`w-full flex flex-col px-5 xl:px-13 ${roboto.className}`}>
			{/* about registrator */}
			<section className="flex flex-row items-center w-full self-center overflow-hidden
			p-5 justify-center
			sm:max-w-[800px] sm:min-w-[600px] sm:h-[397px] sm:p-0 sm:justify-start
			xl:max-w-[1300px] xl:min-w-[1158px] xl:h-[833px]">
				<div className="flex flex-col items-center sm:items-start w-[348px] xl:min-w-[650px] gap-2.5">
					<h1 className={"relative w-[300px] h-[40px] xl:w-[618px] xl:h-[80px]"}>
						<Image src='/land/1/registrator_text.svg' fill alt="Registrator"/>
					</h1>
					<h2 className={`text-center sm:text-start text-[26px] xl:text-5xl`} style={{color: blueColor}}>
						Комплексный контроль технического состояния электромеханического оборудования
					</h2>
					<StartButton/>
				</div>
				<div className={"ml-[-99px] opacity-35 sm:opacity-100 xl:ml-[-334px] absolute sm:relative -z-10" +
					" min-w-[453px] min-h-[391px] xl:min-w-[1024px] xl:min-h-[833px]"}>
					<Image src='/land/1/city_1.svg' fill alt=""/>
				</div>
			</section>
			{/*about site */}
			<section className={`flex flex-col gap-5 sm:gap-0 sm:p-0 sm:flex-row w-full ` +
				`h-[654px] sm:h-[600px] mt-20 items-center justify-between`}>
				<div className={"flex flex-col w-[300px] xl:w-[467px] gap-2.5 sm:gap-5 text-center " +
					"sm:text-start items-center sm:items-start"}>
					<h2 className={`text-2xl xl:text-4xl font-bold`} style={{color: DarkGrayTextColor}}>
						Диагностика и прогнозирование технического состояния
					</h2>
					<p className={`text-[18px] xl:text-xl`} style={{color: DarkGrayTextColor}}>
						Обеспечим постепенный переход к ремонту по фактическому состоянию и прогнозным ремонтам
					</p>
					<StartButton/>
				</div>
				<div className={"relative w-full sm:min-w-[300px] sm:max-w-[400px] xl:min-w-[600px] xl:max-w-[789px] h-full"}>
					<Image src='/land/1/site_cards.svg' fill alt=""/>
				</div>
			</section>
			{/*/!* pie charts *!/*/}
			{/*<section className="flex flex-col my-20">*/}
			{/*	<div className={"flex flex-row gap-20 px-20"}>*/}
			{/*		<div className={"w-1/2 h-[350px] pr-10 flex flex-row justify-between"}>*/}
			{/*			<Typography size={"p"} style={{fontSize: "60px", fontWeight: 700, width: "50%"}}>Уменьшите ваши*/}
			{/*				расходы</Typography>*/}
			{/*			<SimpleBagelChart*/}
			{/*				centerText={"26%"}*/}
			{/*				textStyle={{fontSize: "64px", fontWeight: 600, letterSpacing: "-4px", fill: blueColor}}*/}
			{/*				data={[*/}
			{/*					{name: "in", value: 26, color: blueColor},*/}
			{/*					{name: "out", value: 74, color: grayColor}*/}
			{/*				]}/>*/}
			{/*		</div>*/}
			{/*		<div className={"w-1/2 h-[350px] pr-10 flex flex-row justify-between"}>*/}
			{/*			<Typography size={"p"} style={{fontSize: "60px", fontWeight: 700, width: "50%"}}>Улучшите*/}
			{/*				безопасность</Typography>*/}
			{/*			<SimpleBagelChart*/}
			{/*				centerText={"78%"}*/}
			{/*				textStyle={{fontSize: "64px", fontWeight: 600, letterSpacing: "-4px", fill: blueColor}}*/}
			{/*				data={[*/}
			{/*					{name: "in", value: 78, color: blueColor},*/}
			{/*					{name: "out", value: 22, color: grayColor}*/}
			{/*				]}/>*/}
			{/*		</div>*/}
			{/*	</div>*/}
			{/*	<div className={"w-max mx-20"}>*/}
			{/*		<CLink variant="accent" href={INFO_SITE} style={{fontSize: "36px", fontWeight: 600}}>*/}
			{/*			Узнайте больше о нашем продукте→*/}
			{/*		</CLink>*/}
			{/*	</div>*/}
			{/*</section>*/}
			{/*/!* bye registrator *!/*/}
			{/*<section className="flex flex-row my-20 h-[500px]">*/}
			{/*	<div className={"w-1/2 h-[350px] flex flex-col items-center justify-center"}>*/}
			{/*		<Typography size={"p"} style={{fontSize: "40px", fontWeight: 600, width: "70%", textAlign: "center"}}>*/}
			{/*			Ещё не приобрели регистратор?*/}
			{/*			Выберите удобный для Вас тариф и стоимость*/}
			{/*		</Typography>*/}
			{/*		<Link href={INFO_SITE}>*/}
			{/*			<CButton variant="link" style={{width: "268px"}}> Выбрать </CButton>*/}
			{/*		</Link>*/}
			{/*	</div>*/}
			{/*	<div className={"w-1/2 flex -translate-y-16 justify-end pr-[200px]"}>*/}
			{/*		<Image src='/land/1/box.svg' width={253} height={369} alt=""/>*/}
			{/*	</div>*/}
			{/*</section>*/}
			{/*/!* us contacts *!/*/}
			{/*<section className="flex flex-col px-20  my-20 h-[300px] bg-[#5277F7] justify-center">*/}
			{/*	<Typography size={"p"} style={{fontSize: "64px", color: "white", fontWeight: 500}}>*/}
			{/*		Остались вопросы?*/}
			{/*	</Typography>*/}
			{/*	<Link href={"https://skkia.ru/about.html"}>*/}
			{/*		<button className="cBtn bg-transparent w-[470px] h-[58px] text-2xl text-white"*/}
			{/*						style={{border: `2px white solid`}}>*/}
			{/*			Свяжитесь с нами*/}
			{/*		</button>*/}
			{/*	</Link>*/}
			{/*	<Image src='/land/1/contact_us.svg' width={525} height={439} alt=""*/}
			{/*				 className={'absolute right-20 translate-y-[-100px]'}/>*/}
			{/*</section>*/}
		</main>
	)
}
